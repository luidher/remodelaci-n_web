<script setup>
import { ref } from 'vue'
import { RotateCw } from 'lucide-vue-next'
import { GEM_STONES, METAL_FINISHES } from '../data/ringsCatalog.js'

const emit = defineEmits(['open-custom-3d'])

const selectedGem = ref(GEM_STONES[0].id)
const selectedMetal = ref(METAL_FINISHES[0].id)

const activeGemObj = () => GEM_STONES.find((g) => g.id === selectedGem.value) || GEM_STONES[0]
const activeMetalObj = () =>
  METAL_FINISHES.find((m) => m.id === selectedMetal.value) || METAL_FINISHES[0]
</script>

<template>
  <!-- Aristos "Nuestros Diamantes / Shape Of Gemstone" asymmetrical 3-column band -->
  <section id="gemas" class="gemstone-section">
    <div class="container gemstone-layout">
      <div class="gemstone-title-col">
        <p class="section-eyebrow gem-eyebrow">Personalización 360°</p>
        <h2 class="gemstone-heading">Nuestras Gemas & Metales</h2>
        <p class="gemstone-note">
          Elige la combinación de aleación y piedra central para inspeccionarla al instante en
          nuestro estudio tridimensional.
        </p>
      </div>

      <div class="gemstone-divider-col" aria-hidden="true">
        <span class="hairline"></span>
      </div>

      <div class="gemstone-grid-col">
        <div class="gems-row" role="group" aria-label="Seleccionar gema central">
          <button
            v-for="gem in GEM_STONES"
            :key="gem.id"
            type="button"
            class="gem-tile"
            :class="{ active: selectedGem === gem.id }"
            :aria-pressed="selectedGem === gem.id"
            @click="selectedGem = gem.id"
          >
            <svg viewBox="0 0 64 64" class="facet-svg" aria-hidden="true">
              <polygon
                points="32,4 56,20 50,52 14,52 8,20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.4"
              />
              <polygon
                points="32,12 46,23 41,45 23,45 18,23"
                :fill="gem.swatch"
                fill-opacity="0.88"
                stroke="currentColor"
                stroke-width="1.1"
              />
              <line x1="32" y1="4" x2="32" y2="12" stroke="currentColor" stroke-width="1" />
              <line x1="56" y1="20" x2="46" y2="23" stroke="currentColor" stroke-width="1" />
              <line x1="8" y1="20" x2="18" y2="23" stroke="currentColor" stroke-width="1" />
              <line x1="50" y1="52" x2="41" y2="45" stroke="currentColor" stroke-width="1" />
              <line x1="14" y1="52" x2="23" y2="45" stroke="currentColor" stroke-width="1" />
            </svg>
            <span class="gem-tile-label">{{ gem.name }}</span>
          </button>
        </div>

        <div class="metals-bar">
          <div class="metals-row" role="group" aria-label="Seleccionar metal precioso">
            <button
              v-for="metal in METAL_FINISHES"
              :key="metal.id"
              type="button"
              class="metal-pill"
              :class="{ active: selectedMetal === metal.id }"
              :aria-pressed="selectedMetal === metal.id"
              @click="selectedMetal = metal.id"
            >
              <span class="metal-swatch" :style="{ background: metal.swatch }" aria-hidden="true"></span>
              <span>{{ metal.name }}</span>
            </button>
          </div>

          <button
            type="button"
            class="btn btn-navy launch-btn"
            @click="emit('open-custom-3d', { metalId: selectedMetal, gemId: selectedGem })"
          >
            <RotateCw :size="15" aria-hidden="true" />
            <span>
              Probar {{ activeMetalObj().shortName }} + {{ activeGemObj().name }} en 360°
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gemstone-section {
  background: var(--white-soft);
  padding-block: clamp(3.75rem, 6vw, 5.75rem);
  border-block-end: 1px solid var(--border-subtle);
}

.gemstone-layout {
  display: grid;
  grid-template-columns: 0.9fr auto 1.45fr;
  align-items: center;
  gap: 2.25rem;
}

.gemstone-title-col {
  text-align: end;
}

.gem-eyebrow {
  color: var(--text-gold-on-light);
  margin-block-end: 0.65rem;
}

.gemstone-heading {
  font-size: var(--text-h2);
  font-weight: 300;
  color: var(--navy-900);
  margin-block-end: 0.85rem;
}

.gemstone-note {
  font-size: 0.92rem;
  font-weight: 300;
  color: var(--text-secondary);
  margin-inline-start: auto;
  max-inline-size: 32ch;
}

.gemstone-divider-col {
  display: flex;
  align-items: center;
  justify-content: center;
}

.hairline {
  display: block;
  inline-size: 3.75rem;
  block-size: 1px;
  background: var(--gold-500);
}

.gemstone-grid-col {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.gems-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.gem-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.15rem 0.65rem;
  background: var(--white);
  border: 1px solid var(--border-subtle);
  color: var(--navy-900);
  cursor: pointer;
  transition:
    border-color var(--transition-smooth),
    transform var(--transition-smooth),
    box-shadow var(--transition-smooth);
}

.gem-tile:hover {
  transform: translateY(-2px);
  border-color: var(--gold-500);
}

.gem-tile.active {
  border-color: var(--navy-900);
  box-shadow: inset 0 -3px 0 var(--gold-400);
}

.facet-svg {
  inline-size: 3.1rem;
  block-size: 3.1rem;
  color: var(--navy-900);
}

.gem-tile-label {
  font-size: 0.8rem;
  font-weight: 500;
  text-align: center;
  color: var(--navy-900);
}

.metals-bar {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.1rem;
}

.metals-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.metal-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-block-size: 2.35rem;
  padding: 0.35rem 0.9rem;
  border: 1px solid var(--border-dark);
  background: var(--white);
  color: var(--navy-900);
  font-size: 0.8125rem;
  cursor: pointer;
  transition: border-color var(--transition-smooth), background-color var(--transition-smooth);
}

.metal-pill.active {
  background: var(--navy-900);
  color: var(--gold-300);
  border-color: var(--navy-900);
}

.metal-swatch {
  inline-size: 0.9rem;
  block-size: 0.9rem;
  border-radius: 50%;
  border: 1px solid rgba(11, 28, 56, 0.25);
}

@media (max-width: 980px) {
  .gemstone-layout {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .gemstone-title-col {
    text-align: center;
  }

  .gemstone-note {
    margin-inline: auto;
  }

  .hairline {
    inline-size: 1px;
    block-size: 3rem;
  }

  .metals-bar {
    align-items: center;
  }

  .metals-row {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .gems-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
