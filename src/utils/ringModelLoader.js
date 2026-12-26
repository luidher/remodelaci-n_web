import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { METAL_FINISHES, GEM_STONES } from '../data/ringsCatalog.js'
import { publicAssetUrl } from './publicAssetUrl.js'

const cachedModelPromises = new Map()
const sharedLoader = new GLTFLoader()

/**
 * Loads and normalizes a GLB ring template once per URL.
 * Returns a fresh cloned THREE.Group ready to receive product-specific materials.
 * Note: Clones share geometry buffers with the cache, so callers should only dispose materials.
 */
export async function loadNormalizedRingModel(modelUrl = publicAssetUrl('models/jewelry.glb')) {
  if (!cachedModelPromises.has(modelUrl)) {
    const promise = sharedLoader
      .loadAsync(modelUrl)
      .then((gltf) => {
        const root = gltf.scene
        root.updateMatrixWorld(true)

        // Smooth split-quad normals on plain curved wedding bands (e.g. SAMPLE_BAND01.glb)
        root.traverse((child) => {
          if (!child.isMesh || !child.geometry) return
          const meshName = (child.name || '').toLowerCase()
          if (meshName.includes('plain_band')) {
            const cleanGeom = child.geometry.clone()
            cleanGeom.deleteAttribute('normal')
            const mergedGeom = mergeVertices(cleanGeom, 1e-4)
            cleanGeom.dispose()
            mergedGeom.computeVertexNormals()
            child.geometry.dispose()
            child.geometry = mergedGeom
          }
        })

        const box = new THREE.Box3().setFromObject(root)
        const size = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)

        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const scale = 2.25 / maxDim

        const normalized = new THREE.Group()
        root.position.sub(center)
        normalized.add(root)
        normalized.scale.setScalar(scale)
        // Slight architectural tilt so initial 360 presentation showcases crest and band depth
        normalized.rotation.x = 0.22
        normalized.updateMatrixWorld(true)

        return normalized
      })
      .catch((err) => {
        cachedModelPromises.delete(modelUrl)
        throw err
      })

    cachedModelPromises.set(modelUrl, promise)
  }

  const baseGroup = await cachedModelPromises.get(modelUrl)
  return baseGroup.clone(true)
}

/**
 * Applies physical metallic and gemstone PBR materials to a cloned ring GLB group.
 * Handles both multi-part models (band + gem meshes) and single-mesh bands/solitaires.
 */
export function applyRingMaterials(group, { metalId = 'gold-14k', gemId = 'ruby', isSignet = false } = {}) {
  const metal = METAL_FINISHES.find((m) => m.id === metalId) || METAL_FINISHES[0]
  const gem = GEM_STONES.find((g) => g.id === gemId) || GEM_STONES[0]

  const metalMaterial = new THREE.MeshPhysicalMaterial({
    color: metal.color,
    metalness: metal.metalness,
    roughness: metal.roughness,
    clearcoat: metal.clearcoat,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.45
  })

  const accentMaterial = isSignet
    ? new THREE.MeshPhysicalMaterial({
        color: metal.color,
        metalness: Math.max(0.85, metal.metalness - 0.06),
        roughness: Math.min(0.36, metal.roughness + 0.12),
        clearcoat: 0.15,
        envMapIntensity: 1.25
      })
    : new THREE.MeshPhysicalMaterial({
        color: gem.color,
        emissive: gem.emissive,
        emissiveIntensity: 0.35,
        metalness: gem.id === 'onyx' ? 0.12 : 0.05,
        roughness: gem.roughness,
        transmission: gem.transmission,
        thickness: 0.9,
        ior: gem.ior,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.75
      })

  const meshes = []
  group.traverse((child) => {
    if (child.isMesh) meshes.push(child)
  })

  const isSingleMesh = meshes.length === 1
  const createdMaterials = [metalMaterial, accentMaterial]

  meshes.forEach((child) => {
    child.castShadow = true
    child.receiveShadow = true

    const name = (child.name || '').toLowerCase()
    const isMainBand =
      isSingleMesh ||
      name.includes('cube') ||
      name.includes('band') ||
      name.includes('ring') ||
      name.includes('tiffany')
    child.material = isMainBand ? metalMaterial : accentMaterial
  })

  return () => {
    createdMaterials.forEach((mat) => mat.dispose())
  }
}
