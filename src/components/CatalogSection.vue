<script setup>
import { ref, computed, watch } from 'vue'
import { RotateCw, Image as ImageIcon, Search, Maximize2, Check } from 'lucide-vue-next'
import Ring3DViewer from './Ring3DViewer.vue'
import { CATEGORIES, RINGS_CATALOG, getRingModel3D } from '../data/ringsCatalog.js'

const props = defineProps({
  activeCategory: {
    type: String,
    default: 'all'
  }
})

const emit = defineEmits(['open-modal', 'quote-product', 'update:activeCategory'])

const selectedCategory = ref(props.activeCategory)
const searchQuery = ref('')
const activeInline3dId = ref(null)

watch(
  () => props.activeCategory,
  (val) => {
    if (val) selectedCategory.value = val
  }
)

function selectCategory(catId) {
  selectedCategory.value = catId
  emit('update:activeCategory', catId)
}

const filteredRings = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return RINGS_CATALOG.filter((ring) => {
    const matchesCategory =
      selectedCategory.value === 'all' || ring.category === selectedCategory.value
    const matchesQuery =
      !query ||
      ring.name.toLowerCase().includes(query) ||
      ring.categoryLabel.toLowerCase().includes(query) ||
      ring.description.toLowerCase().includes(query) ||
      ring.specs.some((s) => s.toLowerCase().includes(query))
    return matchesCategory && matchesQuery
  })
})

function toggleInline3D(ringId) {
  activeInline3dId.value = activeInline3dId.value === ringId ? null : ringId
}
</script>

<template>
  <section id="catalogo" class="catalog-section">
    <div class="container">
      <div class="catalog-header">
        <div class="catalog-intro">
          <p class="section-eyebrow catalog-eyebrow">Catálogo Oficial · Vista 360°</p>
          <h2 class="catalog-title heading-diamond">Piezas de Autor De La Riva</h2>
          <p class="catalog-subtitle">
            Alterna entre fotografía de estudio y nuestros modelos 3D interactivos (solitario 9mm,
            argolla clásica y graduación) en cualquier anillo del catálogo.
          </p>
        </div>

        <search class="catalog-search">
          <label for="ring-search" class="visually-hidden">Buscar anillo por nombre o categoría</label>
          <div class="search-field">
            <Search :size="16" class="search-icon" aria-hidden="true" />
            <input
              id="ring-search"
              v-model="searchQuery"
              type="search"
              placeholder="Buscar modelo, kilataje o gema…"
              class="search-input"
            />
          </div>
        </search>
      </div>

      <!-- Aristos underlined tab menu (horizontal single-row scroll on narrow viewports) -->
      <div class="tab-bar-scroll" role="group" aria-label="Filtrar catálogo por categoría">
        <button
          v-for="cat in CATEGORIES"
          :key="cat.id"
          type="button"
          class="tab-item"
          :class="{ 'is-active': selectedCategory === cat.id }"
          :aria-pressed="selectedCategory === cat.id"
          @click="selectCategory(cat.id)"
        >
          {{ cat.label }}
        </button>
      </div>

      <div v-if="filteredRings.length === 0" class="empty-state">
        <p>No se encontraron anillos que coincidan con «{{ searchQuery }}».</p>
        <button
          type="button"
          class="btn btn-outline-navy"
          @click="searchQuery = ''; selectCategory('all')"
        >
          Mostrar toda la colección
        </button>
      </div>

      <ul v-else class="rings-grid">
        <li v-for="(ring, index) in filteredRings" :key="ring.id" class="ring-card">
          <div class="ring-media">
            <Ring3DViewer
              v-if="activeInline3dId === ring.id"
              :model-url="getRingModel3D(ring.modelId).url"
              :metal-id="ring.metalId"
              :gem-id="ring.gemId"
              :is-signet="Boolean(ring.isSignet)"
              :product-name="ring.name"
              :initial-angle="ring.initialAngle"
              compact
            />
            <img
              v-else
              :src="ring.image"
              :alt="ring.imageAlt"
              width="1024"
              height="1024"
              :loading="index < 3 ? 'eager' : 'lazy'"
              class="ring-photo"
            />

            <span class="ring-badge">{{ ring.badge }}</span>

            <div class="media-mode-switch" role="group" :aria-label="`Modo de vista para ${ring.name}`">
              <button
                type="button"
                class="mode-btn"
                :class="{ active: activeInline3dId !== ring.id }"
                :aria-pressed="activeInline3dId !== ring.id"
                @click="activeInline3dId = null"
              >
                <ImageIcon :size="13" aria-hidden="true" />
                <span>Foto</span>
              </button>
              <button
                type="button"
                class="mode-btn"
                :class="{ active: activeInline3dId === ring.id }"
                :aria-pressed="activeInline3dId === ring.id"
                @click="toggleInline3D(ring.id)"
              >
                <RotateCw :size="13" aria-hidden="true" />
                <span>3D 360°</span>
              </button>
            </div>
          </div>

          <div class="ring-body">
            <p class="ring-category">{{ ring.categoryLabel }}</p>
            <h3 class="ring-name">{{ ring.name }}</h3>
            <p class="ring-desc">{{ ring.description }}</p>

            <ul class="ring-specs">
              <li v-for="spec in ring.specs" :key="spec">
                <Check :size="14" class="ring-spec-icon" aria-hidden="true" />
                <span>{{ spec }}</span>
              </li>
            </ul>

            <p class="ring-price-note">{{ ring.priceNote }}</p>

            <div class="ring-actions">
              <button
                type="button"
                class="btn btn-navy ring-btn-3d"
                @click="emit('open-modal', ring)"
              >
                <Maximize2 :size="15" aria-hidden="true" />
                <span>Estudio 360°</span>
              </button>
              <button
                type="button"
                class="btn btn-outline-navy ring-btn-quote"
                @click="emit('quote-product', ring)"
              >
                Cotizar
              </button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.catalog-section {
  padding-block: clamp(3.5rem, 6vw, 5.5rem);
  background: var(--white);
  border-block-start: 1px solid var(--border-subtle);
}

.catalog-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.5rem;
  margin-block-end: 2rem;
}

.catalog-eyebrow {
  color: var(--text-gold-on-light);
  margin-block-end: 0.65rem;
}

.catalog-title {
  font-size: var(--text-h2);
  font-weight: 300;
  color: var(--navy-900);
}

.catalog-subtitle {
  color: var(--text-secondary);
  font-weight: 300;
  max-inline-size: 60ch;
  margin-inline: auto;
  margin-block-start: 1rem;
}

.catalog-search {
  inline-size: min(100%, 24rem);
}

.search-field {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  inset-inline-start: 0.85rem;
  color: var(--navy-600);
  pointer-events: none;
}

.search-input {
  inline-size: 100%;
  min-block-size: 2.85rem;
  padding: 0.5rem 0.9rem 0.5rem 2.5rem;
  border: 0;
  border-block-end: 1px solid var(--navy-900);
  background: var(--white-soft);
  color: var(--navy-900);
  font-size: 0.92rem;
}

.search-input::placeholder {
  color: var(--navy-600);
}

.tab-bar-scroll {
  display: flex;
  justify-content: safe center;
  gap: 1.5rem;
  overflow-x: auto;
  border-block-end: 1px solid var(--border-subtle);
  margin-block-end: 2.5rem;
  padding-inline: 0.25rem;
}

.tab-item {
  position: relative;
  flex: none;
  min-block-size: 2.85rem;
  padding: 0.5rem 0.25rem 0.8rem;
  border: 0;
  background: transparent;
  font-family: var(--font-sans);
  font-size: 0.84rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--navy-600);
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--transition-smooth);
}

.tab-item:hover {
  color: var(--navy-900);
}

.tab-item.is-active {
  color: var(--navy-900);
}

.tab-item.is-active::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  border-block-end: 2px solid var(--gold-500);
}

.rings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(19.5rem, 1fr));
  gap: 1.75rem;
}

.ring-card {
  display: flex;
  flex-direction: column;
  background: var(--white);
  border: 1px solid var(--border-subtle);
  transition:
    transform var(--transition-smooth),
    box-shadow var(--transition-smooth),
    border-color var(--transition-smooth);
}

.ring-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-editorial);
  border-color: var(--gold-500);
}

.ring-media {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--navy-950);
  overflow: hidden;
}

.ring-photo {
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ring-card:hover .ring-photo {
  transform: scale(1.04);
}

.ring-badge {
  position: absolute;
  inset-block-start: 0.85rem;
  inset-inline-start: 0.85rem;
  padding: 0.28rem 0.7rem;
  background: rgba(11, 28, 56, 0.86);
  border: 1px solid var(--border-gold);
  color: var(--gold-300);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  pointer-events: none;
}

.media-mode-switch {
  position: absolute;
  inset-block-start: 0.85rem;
  inset-inline-end: 0.85rem;
  display: inline-flex;
  padding: 0.18rem;
  background: rgba(6, 18, 36, 0.88);
  border: 1px solid var(--border-gold);
}

.mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-block-size: 1.85rem;
  padding: 0.2rem 0.6rem;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.76);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--transition-smooth), color var(--transition-smooth);
}

.mode-btn.active {
  background: var(--gold-400);
  color: var(--navy-950);
}

.ring-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.45rem;
  gap: 0.55rem;
}

.ring-category {
  font-size: 0.72rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--text-gold-on-light);
}

.ring-name {
  font-size: var(--text-h3);
  font-weight: 400;
  color: var(--navy-900);
}

.ring-desc {
  font-size: 0.92rem;
  font-weight: 300;
  color: var(--text-secondary);
}

.ring-specs {
  display: grid;
  gap: 0.35rem;
  padding-block: 0.65rem;
  border-block: 1px solid var(--border-subtle);
  margin-block-start: 0.25rem;
}

.ring-specs li {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--navy-900);
}

.ring-spec-icon {
  color: var(--gold-700);
  flex-shrink: 0;
}

.ring-price-note {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--navy-700);
}

.ring-actions {
  display: flex;
  gap: 0.6rem;
  margin-block-start: auto;
  padding-block-start: 0.5rem;
}

.ring-btn-3d {
  flex: 1;
  padding-inline: 1rem;
}

.ring-btn-quote {
  padding-inline: 1.15rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem 1.5rem;
  text-align: center;
  background: var(--white-soft);
  border: 1px dashed var(--border-dark);
  color: var(--text-secondary);
}
</style>
