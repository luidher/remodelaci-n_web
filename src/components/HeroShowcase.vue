<script setup>
import { ref } from 'vue'
import { ArrowRight, RotateCw } from 'lucide-vue-next'
import Ring3DViewer from './Ring3DViewer.vue'
import { METAL_FINISHES, GEM_STONES } from '../data/ringsCatalog.js'

const emit = defineEmits(['open-studio'])

const heroMetal = ref('gold-14k')
const heroGem = ref('ruby')
</script>

<template>
  <section id="inicio" class="hero-aristos">
    <div class="container hero-layout">
      <div class="hero-editorial">
        <p class="section-eyebrow hero-eyebrow">Colección De La Riva · Desde 1886</p>
        <h1 class="hero-title">
          El Arte del <span class="gold-accent">Anillo de Graduación</span> y Alta Joyería
        </h1>
        <p class="hero-subtitle">
          Combinamos el legado artesanal iniciado en Guatemala en 1946 con inspección interactiva
          en 360 grados. Gira nuestro modelo tridimensional y aprecia cada relieve en oro y gemas
          certificadas.
        </p>

        <div class="hero-ctas">
          <a href="#catalogo" class="btn btn-navy">
            <span>Explorar Catálogo</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </a>
          <button type="button" class="btn btn-outline-navy" @click="emit('open-studio')">
            <RotateCw :size="15" aria-hidden="true" />
            <span>Estudio 3D 360°</span>
          </button>
        </div>

        <dl class="hero-metrics">
          <div class="metric-item">
            <dt>1946</dt>
            <dd>Primer anillo de graduación en Guatemala</dd>
          </div>
          <div class="metric-item">
            <dt>10K · 14K · 18K</dt>
            <dd>Oro certificado y garantía de por vida</dd>
          </div>
        </dl>
      </div>

      <div class="hero-showcase-col">
        <div class="pedestal-card">
          <div class="pedestal-viewer">
            <Ring3DViewer
              :metal-id="heroMetal"
              :gem-id="heroGem"
              product-name="Anillo Conmemorativo De La Riva"
            />
          </div>

          <div class="pedestal-bar">
            <div class="pedestal-bar-top">
              <span class="pedestal-kicker">Vista 360° en Vivo · Modelo <code>jewelry.glb</code></span>
              <button type="button" class="pedestal-expand" @click="emit('open-studio')">
                Pantalla completa →
              </button>
            </div>

            <div class="pedestal-swatches">
              <div class="swatch-group" role="group" aria-label="Cambiar acabado metálico">
                <button
                  v-for="metal in METAL_FINISHES"
                  :key="metal.id"
                  type="button"
                  class="metal-chip"
                  :class="{ active: heroMetal === metal.id }"
                  :aria-pressed="heroMetal === metal.id"
                  @click="heroMetal = metal.id"
                >
                  <span class="dot" :style="{ background: metal.swatch }" aria-hidden="true"></span>
                  <span>{{ metal.shortName }}</span>
                </button>
              </div>

              <div class="swatch-group" role="group" aria-label="Cambiar piedra central">
                <button
                  v-for="gem in GEM_STONES"
                  :key="gem.id"
                  type="button"
                  class="gem-chip"
                  :class="{ active: heroGem === gem.id }"
                  :aria-label="`Gema ${gem.name}`"
                  :aria-pressed="heroGem === gem.id"
                  @click="heroGem = gem.id"
                >
                  <span class="dot" :style="{ background: gem.swatch }" aria-hidden="true"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-aristos {
  background: var(--white);
  padding-block: clamp(2.75rem, 4.8vw, 4.5rem);
  border-block-end: 1px solid var(--border-subtle);
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: center;
  gap: clamp(2rem, 4.5vw, 4.5rem);
}

.hero-eyebrow {
  color: var(--text-gold-on-light);
  margin-block-end: 1rem;
}

.hero-title {
  font-size: var(--text-hero);
  font-weight: 300;
  color: var(--navy-900);
  margin-block-end: 1.25rem;
}

.gold-accent {
  font-style: italic;
  color: var(--gold-700);
}

.hero-subtitle {
  font-size: 1.05rem;
  font-weight: 300;
  color: var(--text-secondary);
  max-inline-size: 52ch;
  margin-block-end: 2rem;
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-block-end: 2.5rem;
}

.hero-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  padding-block-start: 1.5rem;
  border-block-start: 1px solid var(--border-dark);
}

.metric-item dt {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--navy-900);
}

.metric-item dd {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.pedestal-card {
  background: var(--navy-900);
  border: 1px solid var(--gold-500);
  padding: 0.85rem;
  box-shadow: var(--shadow-editorial);
}

.pedestal-viewer {
  aspect-ratio: 4 / 3.3;
  min-block-size: 21.5rem;
}

.pedestal-bar {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 0.9rem 0.45rem 0.25rem;
  color: var(--white);
}

.pedestal-bar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pedestal-kicker {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gold-300);
}

.pedestal-expand {
  border: 0;
  background: transparent;
  padding: 0.2rem 0;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--white);
  cursor: pointer;
  border-block-end: 1px solid var(--gold-400);
}

.pedestal-swatches {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.swatch-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.metal-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-block-size: 2rem;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-xs);
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  color: var(--white);
  font-size: 0.75rem;
  cursor: pointer;
  transition: border-color var(--transition-smooth), background-color var(--transition-smooth);
}

.metal-chip.active {
  border-color: var(--gold-400);
  background: rgba(212, 175, 55, 0.2);
  color: var(--gold-200);
}

.gem-chip {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2rem;
  min-block-size: 2rem;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
}

.gem-chip.active {
  border-color: var(--gold-400);
  background: rgba(212, 175, 55, 0.24);
}

.dot {
  inline-size: 0.85rem;
  block-size: 0.85rem;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.4);
}

@media (max-width: 960px) {
  .hero-layout {
    grid-template-columns: 1fr;
  }

  .pedestal-viewer {
    min-block-size: 19rem;
  }
}

@media (max-width: 560px) {
  .hero-metrics {
    grid-template-columns: 1fr;
  }
}
</style>
