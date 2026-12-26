<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { X, Check, MessageCircle, Sparkles } from 'lucide-vue-next'
import Ring3DViewer from './Ring3DViewer.vue'
import {
  METAL_FINISHES,
  GEM_STONES,
  RING_MODELS_3D,
  getRingModel3D
} from '../data/ringsCatalog.js'

const props = defineProps({
  product: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'quote'])

const dialogRef = ref(null)
const selectedMetal = ref('gold-14k')
const selectedGem = ref('ruby')
const selectedModelId = ref('jewelry')

const activeModel = computed(() => getRingModel3D(selectedModelId.value))
const canCustomizeGem = computed(
  () => Boolean(activeModel.value?.hasSeparateGem) && !props.product?.isSignet
)

watch(
  () => props.product,
  (newProduct) => {
    const dialog = dialogRef.value
    if (newProduct) {
      selectedMetal.value = newProduct.metalId
      selectedGem.value = newProduct.gemId
      selectedModelId.value = newProduct.modelId || 'jewelry'
      if (dialog && !dialog.open) {
        dialog.showModal()
      }
    } else if (dialog && dialog.open) {
      dialog.close()
    }
  },
  { flush: 'post' }
)

function handleClose() {
  const dialog = dialogRef.value
  if (dialog) dialog.returnValue = ''
  emit('close')
}

function requestQuote() {
  if (!props.product) return
  const metalName = METAL_FINISHES.find((m) => m.id === selectedMetal.value)?.name || ''
  const gemName = canCustomizeGem.value
    ? GEM_STONES.find((g) => g.id === selectedGem.value)?.name || ''
    : ''
  emit('quote', {
    product: { ...props.product, isSignet: props.product.isSignet || !canCustomizeGem.value },
    metalName,
    gemName
  })
  handleClose()
}

// Fallback light-dismiss for browsers without native closedby="any" (Safari)
let pointerDownOutside = false
function isOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

function onPointerDown(event) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  pointerDownOutside = isOutsideDialog(event, dialog)
}

function onPointerUp(event) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  if (pointerDownOutside && isOutsideDialog(event, dialog)) {
    dialog.close()
  }
  pointerDownOutside = false
}

onMounted(() => {
  const dialog = dialogRef.value
  if (!dialog) return
  dialog.addEventListener('close', handleClose)
})

onBeforeUnmount(() => {
  const dialog = dialogRef.value
  if (!dialog) return
  dialog.removeEventListener('close', handleClose)
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="ring-modal"
    closedby="any"
    aria-labelledby="ring-modal-title"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <div v-if="product" class="modal-layout">
      <div class="modal-viewer-pane">
        <Ring3DViewer
          :model-url="activeModel.url"
          :metal-id="selectedMetal"
          :gem-id="selectedGem"
          :is-signet="Boolean(product.isSignet)"
          :product-name="`${product.name} — ${activeModel.label}`"
          :initial-angle="product.initialAngle"
        />
      </div>

      <div class="modal-details-pane">
        <div class="modal-header">
          <div>
            <p class="modal-eyebrow">{{ product.categoryLabel }}</p>
            <h1 id="ring-modal-title" class="modal-title">{{ product.name }}</h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              class="close-btn"
              aria-label="Cerrar estudio 3D"
              autofocus
            >
              <X :size="20" aria-hidden="true" />
            </button>
          </form>
        </div>

        <p class="modal-desc">{{ product.description }}</p>

        <div class="customizer-block">
          <p class="control-label">Modelo 3D de Referencia</p>
          <div class="swatch-row" role="group" aria-label="Seleccionar modelo 3D de ejemplo">
            <button
              v-for="model in RING_MODELS_3D"
              :key="model.id"
              type="button"
              class="swatch-chip"
              :class="{ 'is-selected': selectedModelId === model.id }"
              :aria-pressed="selectedModelId === model.id"
              @click="selectedModelId = model.id"
            >
              <span>{{ model.label }}</span>
            </button>
          </div>
        </div>

        <div class="customizer-block">
          <p class="control-label">Acabado en Metal Precioso (Vista 360° en vivo)</p>
          <div class="swatch-row" role="group" aria-label="Seleccionar metal precioso">
            <button
              v-for="metal in METAL_FINISHES"
              :key="metal.id"
              type="button"
              class="swatch-chip"
              :class="{ 'is-selected': selectedMetal === metal.id }"
              :aria-pressed="selectedMetal === metal.id"
              @click="selectedMetal = metal.id"
            >
              <span class="swatch-dot" :style="{ background: metal.swatch }" aria-hidden="true"></span>
              <span>{{ metal.shortName }}</span>
            </button>
          </div>
        </div>

        <div v-if="canCustomizeGem" class="customizer-block">
          <p class="control-label">Gema Central</p>
          <div class="swatch-row" role="group" aria-label="Seleccionar gema central">
            <button
              v-for="gem in GEM_STONES"
              :key="gem.id"
              type="button"
              class="swatch-chip"
              :class="{ 'is-selected': selectedGem === gem.id }"
              :aria-pressed="selectedGem === gem.id"
              @click="selectedGem = gem.id"
            >
              <span class="swatch-dot" :style="{ background: gem.swatch }" aria-hidden="true"></span>
              <span>{{ gem.name }}</span>
            </button>
          </div>
        </div>

        <ul class="spec-list">
          <li v-for="spec in product.specs" :key="spec">
            <Check :size="16" class="spec-icon" aria-hidden="true" />
            <span>{{ spec }}</span>
          </li>
        </ul>

        <div class="modal-note">
          <Sparkles :size="16" aria-hidden="true" />
          <span>
            Modelo 3D referencial (<code>{{ activeModel.fileName }}</code>) para inspección 360° en
            tiempo real.
          </span>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-gold" @click="requestQuote">
            <MessageCircle :size="18" aria-hidden="true" />
            <span>Cotizar esta Configuración</span>
          </button>
          <form method="dialog">
            <button type="submit" class="btn btn-outline-gold">Volver al Catálogo</button>
          </form>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.ring-modal {
  inline-size: min(94vw, 70rem);
  overflow: auto;
}

.modal-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  block-size: min(86dvb, 44rem);
  min-block-size: 28rem;
}

.modal-viewer-pane {
  position: relative;
  padding: 1.25rem;
  background: var(--navy-950);
  min-block-size: 0;
  block-size: 100%;
  display: flex;
}

.modal-details-pane {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  padding: 1.65rem;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: linear-gradient(180deg, var(--navy-900) 0%, var(--navy-950) 100%);
  border-inline-start: 1px solid var(--border-gold);
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.modal-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--gold-400);
  margin-block-end: 0.35rem;
}

.modal-title {
  font-size: clamp(1.65rem, 1.3rem + 1vw, 2.25rem);
  color: var(--text-on-dark);
}

.close-btn {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.5rem;
  min-block-size: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: rgba(255, 255, 255, 0.05);
  color: var(--gold-300);
  cursor: pointer;
  transition: background-color var(--transition-smooth);
}

.close-btn:hover {
  background: rgba(229, 198, 108, 0.2);
}

.modal-desc {
  color: var(--text-on-dark-muted);
  font-size: 0.9375rem;
  max-inline-size: 55ch;
}

.customizer-block {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.control-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--gold-300);
}

.swatch-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.swatch-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-block-size: 2.25rem;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-xs);
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-on-dark);
  font-size: 0.8125rem;
  cursor: pointer;
  transition: border-color var(--transition-smooth), background-color var(--transition-smooth);
}

.swatch-chip:hover {
  border-color: var(--gold-400);
}

.swatch-chip.is-selected {
  border-color: var(--gold-300);
  background: rgba(229, 198, 108, 0.18);
  color: var(--gold-200);
  font-weight: 600;
}

.swatch-dot {
  inline-size: 0.9rem;
  block-size: 0.9rem;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.spec-list {
  display: grid;
  gap: 0.45rem;
  padding-block: 0.5rem;
  border-block: 1px solid rgba(255, 255, 255, 0.1);
}

.spec-list li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.875rem;
  color: var(--text-on-dark);
}

.spec-icon {
  color: var(--gold-400);
  flex-shrink: 0;
}

.modal-note {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--gold-300);
  background: rgba(229, 198, 108, 0.08);
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(229, 198, 108, 0.2);
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block-start: auto;
}

@media (max-width: 860px) {
  .modal-layout {
    grid-template-columns: 1fr;
    block-size: auto;
  }

  .modal-viewer-pane {
    block-size: 22rem;
    min-block-size: 22rem;
  }

  .modal-details-pane {
    border-inline-start: 0;
    border-block-start: 1px solid var(--border-gold);
  }
}
</style>
