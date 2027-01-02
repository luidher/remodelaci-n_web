<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RotateCw, Pause, Play, ZoomIn, ZoomOut, RotateCcw } from 'lucide-vue-next'
import { loadNormalizedRingModel, applyRingMaterials } from '../utils/ringModelLoader.js'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'

const props = defineProps({
  modelUrl: {
    type: String,
    default: () => publicAssetUrl('models/jewelry.glb')
  },
  metalId: {
    type: String,
    default: 'gold-14k'
  },
  gemId: {
    type: String,
    default: 'ruby'
  },
  isSignet: {
    type: Boolean,
    default: false
  },
  productName: {
    type: String,
    default: 'Anillo De La Riva'
  },
  compact: {
    type: Boolean,
    default: false
  },
  initialAngle: {
    type: Object,
    default: () => ({ theta: 0.55, phi: 1.05 })
  }
})

const containerRef = ref(null)
const isLoading = ref(true)
const loadError = ref(false)
const autoRotate = ref(true)
const isVisible = ref(true)

let scene = null
let camera = null
let renderer = null
let controls = null
let pmremGenerator = null
let envRenderTarget = null
let ringGroup = null
let disposeMaterials = null
let animationFrameId = null
let resizeObserver = null
let intersectionObserver = null
let prefersReducedMotion = false
let modelLoadToken = 0
let isUnmounted = false

const DEFAULT_DISTANCE = 4.35

function updateCameraFromSpherical(theta, phi, radius = DEFAULT_DISTANCE) {
  if (!camera || !controls) return
  const spherical = new THREE.Spherical(radius, phi, theta)
  camera.position.setFromSpherical(spherical)
  controls.update()
}

function setPresetView(preset) {
  autoRotate.value = false
  if (controls) controls.autoRotate = false

  switch (preset) {
    case 'front':
      updateCameraFromSpherical(0, Math.PI / 2.2, DEFAULT_DISTANCE)
      break
    case 'side':
      updateCameraFromSpherical(Math.PI / 2, Math.PI / 2.1, DEFAULT_DISTANCE)
      break
    case 'top':
      updateCameraFromSpherical(0, 0.35, DEFAULT_DISTANCE)
      break
    case 'back':
      updateCameraFromSpherical(Math.PI, Math.PI / 2.1, DEFAULT_DISTANCE)
      break
    default:
      updateCameraFromSpherical(props.initialAngle.theta, props.initialAngle.phi, DEFAULT_DISTANCE)
      break
  }
}

function toggleAutoRotate() {
  autoRotate.value = !autoRotate.value
  if (controls) {
    controls.autoRotate = autoRotate.value && !prefersReducedMotion
  }
}

function zoomBy(factor) {
  if (!camera || !controls) return
  const direction = new THREE.Vector3().subVectors(camera.position, controls.target)
  const newLength = THREE.MathUtils.clamp(direction.length() * factor, 2.3, 6.8)
  direction.setLength(newLength)
  camera.position.copy(controls.target).add(direction)
  controls.update()
}

function resetView() {
  autoRotate.value = !prefersReducedMotion
  if (controls) controls.autoRotate = autoRotate.value
  updateCameraFromSpherical(props.initialAngle.theta, props.initialAngle.phi, DEFAULT_DISTANCE)
}

function startLoop() {
  if (animationFrameId !== null || !renderer || !scene || !camera) return
  const renderFrame = () => {
    if (!isVisible.value || !renderer) {
      animationFrameId = null
      return
    }
    controls?.update()
    renderer.render(scene, camera)
    animationFrameId = requestAnimationFrame(renderFrame)
  }
  animationFrameId = requestAnimationFrame(renderFrame)
}

function stopLoop() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
}

function syncMaterials() {
  if (!ringGroup) return
  if (disposeMaterials) disposeMaterials()
  disposeMaterials = applyRingMaterials(ringGroup, {
    metalId: props.metalId,
    gemId: props.gemId,
    isSignet: props.isSignet
  })
}

async function loadModel(url) {
  if (!scene) return
  const token = ++modelLoadToken
  isLoading.value = true
  loadError.value = false

  try {
    const nextGroup = await loadNormalizedRingModel(url)
    if (isUnmounted || token !== modelLoadToken || !scene) return

    if (ringGroup) {
      scene.remove(ringGroup)
      ringGroup = null
    }
    if (disposeMaterials) {
      disposeMaterials()
      disposeMaterials = null
    }

    ringGroup = nextGroup
    syncMaterials()
    scene.add(ringGroup)
    isLoading.value = false
  } catch (err) {
    if (isUnmounted || token !== modelLoadToken) return
    console.error('Error loading 3D ring model:', url, err)
    isLoading.value = false
    loadError.value = true
  }
}

onMounted(async () => {
  const container = containerRef.value
  if (!container) return

  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    autoRotate.value = false
  }

  try {
    const width = container.clientWidth || 360
    const height = container.clientHeight || 360

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    pmremGenerator = new THREE.PMREMGenerator(renderer)
    const environment = new RoomEnvironment()
    envRenderTarget = pmremGenerator.fromScene(environment, 0.04)
    scene.environment = envRenderTarget.texture
    environment.dispose()

    const keyLight = new THREE.DirectionalLight(0xfff1d0, 2.4)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0x8bb0ff, 1.1)
    fillLight.position.set(-5, 2, -3)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xf6d37a, 1.5)
    rimLight.position.set(0, -4, -5)
    scene.add(rimLight)

    controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.minDistance = 2.3
    controls.maxDistance = 6.8
    controls.autoRotate = autoRotate.value
    controls.autoRotateSpeed = 2.1

    updateCameraFromSpherical(props.initialAngle.theta, props.initialAngle.phi, DEFAULT_DISTANCE)

    await loadModel(props.modelUrl)

    resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.floor(entry.contentRect.width)
        const h = Math.floor(entry.contentRect.height)
        if (w > 0 && h > 0 && camera && renderer) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h, false)
        }
      }
    })
    resizeObserver.observe(container)

    if ('IntersectionObserver' in window) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          isVisible.value = Boolean(entry?.isIntersecting)
          if (isVisible.value) startLoop()
          else stopLoop()
        },
        { rootMargin: '120px' }
      )
      intersectionObserver.observe(container)
    }

    container.addEventListener('contentvisibilityautostatechange', (event) => {
      isVisible.value = !event.skipped
      if (isVisible.value) startLoop()
      else stopLoop()
    })

    startLoop()
  } catch (err) {
    console.error('Error initializing 3D ring viewer:', err)
    isLoading.value = false
    loadError.value = true
  }
})

watch(
  () => props.modelUrl,
  (url) => {
    if (url && scene) {
      loadModel(url)
    }
  }
)

watch(
  () => [props.metalId, props.gemId, props.isSignet],
  () => syncMaterials()
)

watch(
  () => props.initialAngle,
  (angle) => {
    if (angle) {
      updateCameraFromSpherical(angle.theta, angle.phi, DEFAULT_DISTANCE)
    }
  },
  { deep: true }
)

onBeforeUnmount(() => {
  isUnmounted = true
  stopLoop()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  if (disposeMaterials) {
    disposeMaterials()
    disposeMaterials = null
  }
  if (ringGroup && scene) {
    scene.remove(ringGroup)
  }
  ringGroup = null
  controls?.dispose()
  envRenderTarget?.dispose()
  pmremGenerator?.dispose()
  if (renderer) {
    renderer.dispose()
    if (renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement)
    }
  }
})
</script>

<template>
  <div class="viewer-shell" :class="{ 'is-compact': compact }">
    <div
      ref="containerRef"
      class="viewer-canvas-host"
      role="img"
      :aria-label="`Vista interactiva 3D 360 grados del modelo ${productName}`"
    >
      <div v-if="isLoading" class="viewer-status">
        <span class="spinner" aria-hidden="true"></span>
        <span>Cargando modelo 3D…</span>
      </div>
      <div v-else-if="loadError" class="viewer-status">
        <span>No se pudo cargar el modelo 3D.</span>
      </div>
    </div>

    <div class="viewer-badge" :class="{ 'is-compact-badge': compact }" aria-hidden="true">
      <RotateCw :size="14" />
      <span v-if="compact">360°</span>
      <span v-else>360° Interactivo · Arrastra para girar</span>
    </div>

    <div v-if="!compact" class="viewer-bottom-bar">
      <div class="viewer-presets" role="group" aria-label="Ángulos rápidos del anillo">
        <button type="button" class="preset-btn" @click="setPresetView('front')">Frontal</button>
        <button type="button" class="preset-btn" @click="setPresetView('side')">Perfil</button>
        <button type="button" class="preset-btn" @click="setPresetView('top')">Superior</button>
        <button type="button" class="preset-btn" @click="setPresetView('back')">Interior</button>
      </div>

      <div class="viewer-toolbar" role="group" aria-label="Controles de visualización 3D">
        <button
          type="button"
          class="tool-btn"
          :aria-label="autoRotate ? 'Pausar rotación automática' : 'Reanudar rotación automática'"
          :aria-pressed="autoRotate"
          @click="toggleAutoRotate"
        >
          <Pause v-if="autoRotate" :size="16" aria-hidden="true" />
          <Play v-else :size="16" aria-hidden="true" />
        </button>
        <button type="button" class="tool-btn" aria-label="Acercar anillo" @click="zoomBy(0.84)">
          <ZoomIn :size="16" aria-hidden="true" />
        </button>
        <button type="button" class="tool-btn" aria-label="Alejar anillo" @click="zoomBy(1.18)">
          <ZoomOut :size="16" aria-hidden="true" />
        </button>
        <button type="button" class="tool-btn" aria-label="Restablecer vista 360°" @click="resetView">
          <RotateCcw :size="16" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-else class="viewer-toolbar" role="group" aria-label="Controles de visualización 3D">
      <button
        type="button"
        class="tool-btn"
        :aria-label="autoRotate ? 'Pausar rotación automática' : 'Reanudar rotación automática'"
        :aria-pressed="autoRotate"
        @click="toggleAutoRotate"
      >
        <Pause v-if="autoRotate" :size="16" aria-hidden="true" />
        <Play v-else :size="16" aria-hidden="true" />
      </button>
      <button type="button" class="tool-btn" aria-label="Acercar anillo" @click="zoomBy(0.84)">
        <ZoomIn :size="16" aria-hidden="true" />
      </button>
      <button type="button" class="tool-btn" aria-label="Alejar anillo" @click="zoomBy(1.18)">
        <ZoomOut :size="16" aria-hidden="true" />
      </button>
      <button type="button" class="tool-btn" aria-label="Restablecer vista 360°" @click="resetView">
        <RotateCcw :size="16" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.viewer-shell {
  position: relative;
  container-type: inline-size;
  inline-size: 100%;
  block-size: 100%;
  min-block-size: 22rem;
  border-radius: var(--radius-xs);
  background:
    radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.16) 0%, rgba(19, 44, 84, 0.72) 48%, var(--navy-950) 100%);
  overflow: hidden;
  border: 1px solid var(--border-gold);
}

.viewer-shell.is-compact {
  position: absolute;
  inset: 0;
  min-block-size: 0;
  border-radius: 0;
  border: 0;
}

.viewer-canvas-host {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  cursor: grab;
  touch-action: none;
}

.viewer-canvas-host :deep(canvas) {
  display: block;
  inline-size: 100%;
  block-size: 100%;
}

.viewer-canvas-host:active {
  cursor: grabbing;
}

.viewer-status {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.75rem;
  color: var(--gold-300);
  font-size: 0.9rem;
  pointer-events: none;
}

.spinner {
  inline-size: 2rem;
  block-size: 2rem;
  border: 2px solid rgba(243, 226, 169, 0.25);
  border-top-color: var(--gold-300);
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.viewer-badge {
  position: absolute;
  inset-block-start: 0.75rem;
  inset-inline-start: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.7rem;
  border-radius: var(--radius-pill);
  background: rgba(5, 13, 28, 0.78);
  border: 1px solid var(--border-gold);
  color: var(--gold-300);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  pointer-events: none;
  backdrop-filter: blur(6px);
}

.viewer-badge.is-compact-badge {
  inset-block-start: auto;
  inset-block-end: 0.85rem;
  inset-inline-start: 0.85rem;
}

.viewer-bottom-bar {
  position: absolute;
  inset-block-end: 0.85rem;
  inset-inline: 0.85rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  pointer-events: none;
}

.viewer-bottom-bar > * {
  pointer-events: auto;
}

.viewer-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.viewer-bottom-bar .viewer-toolbar {
  position: static;
}

.preset-btn {
  min-block-size: 2rem;
  padding: 0.25rem 0.7rem;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(229, 198, 108, 0.38);
  background: rgba(5, 13, 28, 0.78);
  color: var(--text-on-dark);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background-color var(--transition-smooth), border-color var(--transition-smooth);
}

.preset-btn:hover {
  background: rgba(201, 161, 59, 0.24);
  border-color: var(--gold-300);
}

.viewer-toolbar {
  position: absolute;
  inset-block-end: 0.85rem;
  inset-inline-end: 0.85rem;
  display: flex;
  gap: 0.35rem;
}

.tool-btn {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.25rem;
  min-block-size: 2.25rem;
  border-radius: 50%;
  border: 1px solid rgba(229, 198, 108, 0.42);
  background: rgba(5, 13, 28, 0.8);
  color: var(--gold-300);
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background-color var(--transition-smooth), transform var(--transition-smooth);
}

.tool-btn:hover {
  background: rgba(201, 161, 59, 0.26);
  transform: translateY(-1px);
}

@container (max-width: 30rem) {
  .viewer-badge:not(.is-compact-badge) {
    inset-block-start: 0.6rem;
    inset-inline-start: 0.6rem;
    max-inline-size: calc(100% - 1.2rem);
    padding: 0.3rem 0.6rem;
    font-size: 0.7rem;
  }

  .viewer-bottom-bar {
    inset-block-end: 0.65rem;
    inset-inline: 0.6rem;
    flex-direction: column;
    align-items: center;
    gap: 0.45rem;
  }

  .viewer-presets {
    justify-content: center;
    gap: 0.3rem;
  }

  .preset-btn {
    min-block-size: 1.95rem;
    padding: 0.2rem 0.52rem;
    font-size: 0.72rem;
  }

  .viewer-bottom-bar .viewer-toolbar {
    justify-content: center;
    gap: 0.4rem;
  }
}
</style>
