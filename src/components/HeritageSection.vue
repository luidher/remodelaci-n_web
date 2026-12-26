<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ChevronLeft,
  ChevronRight,
  Gem,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn
} from 'lucide-vue-next'
import { HERITAGE_TIMELINE, LEGACY_COLLECTIONS } from '../data/ringsCatalog.js'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'

const archiveDialogRef = ref(null)
const selectedArchiveIndex = ref(null)

const archives = [
  {
    id: 'fecha-historica',
    jpg: publicAssetUrl('images/heritage/fecha-historica-1946.jpg'),
    webp: publicAssetUrl('images/heritage/fecha-historica-1946.webp'),
    width: 1800,
    height: 646,
    label: 'Archivo 1946',
    title: '1946 · Orígenes de la Tradición',
    caption:
      'Enrique y Juan Manuel De La Riva admirando el primer anillo fabricado en Guatemala, maestro orfebre en taller y entrega familiar del anillo de graduación.'
  },
  {
    id: 'sello-75',
    jpg: publicAssetUrl('images/heritage/sello-75-aniversario.jpg'),
    webp: publicAssetUrl('images/heritage/sello-75-aniversario.webp'),
    width: 1200,
    height: 702,
    label: '75 Aniversario',
    title: 'Sello 75 Aniversario · Desde 1946',
    caption:
      'De La Riva en 1946 introdujo en Guatemala y Centroamérica la tradición del Anillo de Graduación.'
  },
  {
    id: 'troquel-1946',
    jpg: publicAssetUrl('images/heritage/troquel-1946.jpg'),
    webp: publicAssetUrl('images/heritage/troquel-1946.webp'),
    width: 1400,
    height: 993,
    label: 'Diseño 1946',
    title: 'Troquel Original y Anillo Perito 1946',
    caption:
      'Diseño creado en 1946: troquel de acero grabado a mano junto al anillo Perito en oro 10K con el Quetzal y la inscripción «Libertad 15 de Sept. de 1821».'
  },
  {
    id: 'taller-pulido',
    jpg: publicAssetUrl('images/heritage/taller-pulido.jpg'),
    webp: publicAssetUrl('images/heritage/taller-pulido.webp'),
    width: 1280,
    height: 690,
    label: 'Taller · Pulido',
    title: 'Empleados Fabricando Anillos · Área de Pulido',
    caption:
      'Línea de acabado y pulido de alta precisión en la primera fábrica especializada de anillos de graduación en Guatemala.'
  },
  {
    id: 'taller-orfebreria',
    jpg: publicAssetUrl('images/heritage/taller-orfebreria.jpg'),
    webp: publicAssetUrl('images/heritage/taller-orfebreria.webp'),
    width: 1280,
    height: 644,
    label: 'Taller · Orfebrería',
    title: 'Empleados Fabricando Anillos · Bancos de Orfebrería',
    caption:
      'Orfebres guatemaltecos trabajando cada detalle artesanal bajo lupa para asegurar el sello distintivo De La Riva.'
  },
  {
    id: 'historia-1886',
    jpg: publicAssetUrl('images/heritage/historiad.jpg'),
    webp: null,
    width: 800,
    height: 782,
    label: 'Crónica 1886',
    title: 'Nuestra Historia · Establecido en 1886',
    caption:
      'Crónica histórica desde El Guadalete (1886) hasta la primera fábrica centroamericana de anillos de graduación y proyección educativa.'
  }
]

const selectedArchive = computed(() =>
  selectedArchiveIndex.value === null ? null : archives[selectedArchiveIndex.value]
)

function openArchiveById(id) {
  const index = archives.findIndex((item) => item.id === id)
  if (index === -1) return
  selectedArchiveIndex.value = index
  if (!archiveDialogRef.value?.open) {
    archiveDialogRef.value?.showModal()
  }
}

function stepArchive(delta) {
  if (selectedArchiveIndex.value === null) return
  selectedArchiveIndex.value =
    (selectedArchiveIndex.value + delta + archives.length) % archives.length
}

function handleDialogKeydown(event) {
  if (!archiveDialogRef.value?.open) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepArchive(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepArchive(-1)
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleDialogKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleDialogKeydown)
})
</script>

<template>
  <section id="historia" class="heritage-section" aria-labelledby="heritage-main-heading">
    <div class="container">
      <!-- Header -->
      <header class="heritage-header heritage-reveal">
        <p class="section-eyebrow heritage-eyebrow">Nuestra Historia · Desde 1886</p>
        <h2 id="heritage-main-heading" class="heritage-title heading-diamond">
          INDUSTRIAS DE LA RIVA
        </h2>
        <p class="heritage-subtitle">
          Más de siete décadas forjando el símbolo de orgullo académico más importante de Guatemala
          y Centroamérica.
        </p>
      </header>

      <!-- Chapter 1: Panoramic Historic Archive + Navy Plaque -->
      <figure class="archive-showcase heritage-reveal">
        <button
          type="button"
          class="media-trigger archive-panorama-trigger"
          :aria-label="`Ampliar fotografía histórica: ${archives[0].title}`"
          @click="openArchiveById('fecha-historica')"
        >
          <picture>
            <source :srcset="archives[0].webp" type="image/webp" />
            <img
              :src="archives[0].jpg"
              :alt="archives[0].caption"
              :width="archives[0].width"
              :height="archives[0].height"
              loading="lazy"
              class="archive-panorama-img"
            />
          </picture>
          <span class="zoom-pill">
            <ZoomIn :size="14" aria-hidden="true" />
            <span>Ampliar archivo 1946</span>
          </span>
        </button>

        <figcaption class="archive-plaque">
          <span class="archive-plaque-year">1946</span>
          <p class="archive-plaque-quote">
            Una fecha histórica en que De La Riva introduce a Guatemala y Centroamérica la
            <em>Bella Tradición</em> de regalar al graduando un Anillo de Graduación.
          </p>
        </figcaption>
      </figure>

      <!-- Chapter 2: 75 Aniversario Emblem & L. G. Balfour Co. -->
      <div class="story-chapter chapter-anniversary heritage-reveal">
        <div class="anniversary-visual">
          <button
            type="button"
            class="emblem-frame media-trigger"
            :aria-label="`Ampliar emblema: ${archives[1].title}`"
            @click="openArchiveById('sello-75')"
          >
            <picture>
              <source :srcset="archives[1].webp" type="image/webp" />
              <img
                :src="archives[1].jpg"
                :alt="archives[1].title"
                :width="archives[1].width"
                :height="archives[1].height"
                loading="lazy"
                class="emblem-img"
              />
            </picture>
          </button>
        </div>

        <div class="chapter-copy">
          <p class="section-eyebrow chapter-eyebrow">Tradición y Representación</p>
          <h3 class="chapter-lead-display">Hace 75 años De La Riva</h3>
          <p class="chapter-body-lg">
            es elegida por la empresa <strong>L. G. Balfour Co.</strong> para ser distribuidora y
            representante exclusiva para Guatemala, El Salvador y Honduras por 25 años.
          </p>

          <dl class="heritage-facts">
            <div class="heritage-fact">
              <dt>1946</dt>
              <dd>Inicio de la tradición</dd>
            </div>
            <div class="heritage-fact">
              <dt>25 años</dt>
              <dd>Representación exclusiva</dd>
            </div>
            <div class="heritage-fact">
              <dt>3 países</dt>
              <dd>Guatemala, El Salvador y Honduras</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Chapter 3: 1946 Original Steel Die & 1970 Factory Origin (Reversed Split) -->
      <div class="story-chapter chapter-die heritage-reveal">
        <div class="chapter-copy chapter-copy-accented">
          <p class="section-eyebrow chapter-eyebrow">De Texas a Guatemala · 1970</p>
          <h3 class="chapter-heading">Primera Fábrica de Anillos de Graduación</h3>
          <p class="chapter-body">
            Juan Manuel de la Riva viaja varias veces a la empresa <strong>John Roberts</strong> en
            Texas, Estados Unidos para adquirir los conocimientos necesarios para instalar esta
            nueva industria en Guatemala, y es así como en <strong>1970</strong> se estableció en
            Guatemala la primera fábrica de Anillos de Graduación.
          </p>
          <p class="chapter-body">
            El papel más importante de un Anillo de Graduación De La Riva es hacer sentir orgullosa
            a la persona que lo luce, agregando a cada producto un sello de distinción que nunca
            podrán tener los demás competidores.
          </p>
        </div>

        <figure class="die-figure">
          <button
            type="button"
            class="media-trigger die-frame"
            :aria-label="`Ampliar imagen histórica: ${archives[2].title}`"
            @click="openArchiveById('troquel-1946')"
          >
            <picture>
              <source :srcset="archives[2].webp" type="image/webp" />
              <img
                :src="archives[2].jpg"
                :alt="archives[2].caption"
                :width="archives[2].width"
                :height="archives[2].height"
                loading="lazy"
                class="die-img"
              />
            </picture>
            <span class="zoom-pill zoom-pill-subtle">
              <ZoomIn :size="14" aria-hidden="true" />
              <span>Ver troquel</span>
            </span>
          </button>
          <figcaption class="editorial-caption">
            <strong>Diseño creado en 1946</strong>
            <span>
              Troquel original en acero junto al anillo Perito en oro 10K grabado con el Quetzal.
            </span>
          </figcaption>
        </figure>
      </div>

      <!-- Chapter 4: Artisans Workshop Spread + Brand Manifesto -->
      <div class="workshop-chapter heritage-reveal">
        <div class="workshop-head">
          <p class="section-eyebrow chapter-eyebrow">Manos Guatemaltecas</p>
          <h3 class="chapter-heading">Empleados fabricando Anillos</h3>
        </div>

        <div class="workshop-grid">
          <figure class="workshop-card">
            <button
              type="button"
              class="media-trigger workshop-frame"
              :aria-label="`Ampliar fotografía del taller: ${archives[3].title}`"
              @click="openArchiveById('taller-pulido')"
            >
              <picture>
                <source :srcset="archives[3].webp" type="image/webp" />
                <img
                  :src="archives[3].jpg"
                  :alt="archives[3].caption"
                  :width="archives[3].width"
                  :height="archives[3].height"
                  loading="lazy"
                  class="workshop-img"
                />
              </picture>
              <span class="zoom-pill zoom-pill-subtle">
                <ZoomIn :size="14" aria-hidden="true" />
                <span>Ampliar</span>
              </span>
            </button>
            <figcaption class="editorial-caption">
              <strong>Pulido y Acabado de Precisión</strong>
              <span>Estaciones especializadas que dan brillo y relieve a cada pieza.</span>
            </figcaption>
          </figure>

          <figure class="workshop-card">
            <button
              type="button"
              class="media-trigger workshop-frame"
              :aria-label="`Ampliar fotografía del taller: ${archives[4].title}`"
              @click="openArchiveById('taller-orfebreria')"
            >
              <picture>
                <source :srcset="archives[4].webp" type="image/webp" />
                <img
                  :src="archives[4].jpg"
                  :alt="archives[4].caption"
                  :width="archives[4].width"
                  :height="archives[4].height"
                  loading="lazy"
                  class="workshop-img"
                />
              </picture>
              <span class="zoom-pill zoom-pill-subtle">
                <ZoomIn :size="14" aria-hidden="true" />
                <span>Ampliar</span>
              </span>
            </button>
            <figcaption class="editorial-caption">
              <strong>Bancos de Orfebrería Fina</strong>
              <span>Inspección y ensamblaje artesanal bajo lupa en nuestra planta en Guatemala.</span>
            </figcaption>
          </figure>
        </div>

        <!-- Manifesto Plaque -->
        <div class="manifesto-band">
          <div class="manifesto-copy">
            <p class="manifesto-headline">
              La marca <span>Industrias De La Riva</span> significa Experiencia, Calidad
              Incomparable y Garantía para toda la Vida.
            </p>
            <p class="manifesto-text">
              Cuando usted compra un De La Riva, no solamente compra una pieza de joyería, sino toda
              una Tradición respaldada por una empresa responsable, honesta y sólida, con más de 75
              años de experiencia en la venta y fabricación de los mejores Anillos de Graduación.
            </p>
          </div>
          <div class="manifesto-action">
            <button
              type="button"
              class="btn btn-outline-gold"
              @click="openArchiveById('historia-1886')"
            >
              Ver Crónica Histórica 1886
            </button>
          </div>
        </div>
      </div>

      <!-- Quality Pillars Strip -->
      <div class="pillars-row heritage-reveal">
        <article class="pillar-box">
          <Sparkles :size="20" class="pillar-icon" aria-hidden="true" />
          <h3>Experiencia desde 1946</h3>
          <p>Pioneros del anillo de graduación y primera fábrica especializada de Centroamérica.</p>
        </article>
        <article class="pillar-box">
          <Gem :size="20" class="pillar-icon" aria-hidden="true" />
          <h3>Calidad Incomparable</h3>
          <p>Aleaciones certificadas en oro 10K, 14K, 18K y plata con relieves de alta precisión.</p>
        </article>
        <article class="pillar-box">
          <ShieldCheck :size="20" class="pillar-icon" aria-hidden="true" />
          <h3>Garantía para toda la Vida</h3>
          <p>Respaldo permanente De La Riva en ajuste, limpieza y mantenimiento estructural.</p>
        </article>
      </div>

      <!-- Aristos 3-column Editorial Cards (Timeline & Heritage Highlights) -->
      <div class="editorial-block heritage-reveal">
        <div class="editorial-head">
          <h2 class="editorial-title heading-diamond">Legado en Cada Generación</h2>
          <p class="editorial-sub">Hitos que definen nuestra historia en la joyería guatemalteca.</p>
        </div>

        <div class="timeline-cards">
          <article v-for="step in HERITAGE_TIMELINE" :key="step.year" class="timeline-card">
            <span class="timeline-year">{{ step.year }}</span>
            <h3 class="timeline-card-title">{{ step.title }}</h3>
            <p class="timeline-card-text">{{ step.text }}</p>
          </article>
        </div>
      </div>

      <!-- Complete Legacy Collections Directory -->
      <div class="directory-band heritage-reveal">
        <h3 class="directory-heading">Líneas y Especialidades Completas</h3>
        <div class="directory-grid">
          <article v-for="col in LEGACY_COLLECTIONS" :key="col.group" class="directory-col">
            <h4>{{ col.group }}</h4>
            <ul>
              <li v-for="item in col.items" :key="item">{{ item }}</li>
            </ul>
          </article>
        </div>
      </div>
    </div>

    <!-- Interactive Historical Lightbox (<dialog>) -->
    <dialog
      ref="archiveDialogRef"
      class="archive-modal"
      closedby="any"
      aria-labelledby="archive-modal-title"
      @close="selectedArchiveIndex = null"
    >
      <div v-if="selectedArchive" class="archive-modal-inner">
        <div class="archive-modal-top">
          <div class="archive-modal-heading-group">
            <span class="archive-modal-counter">
              {{ selectedArchiveIndex + 1 }} / {{ archives.length }} · {{ selectedArchive.label }}
            </span>
            <h1 id="archive-modal-title" class="archive-modal-title">{{ selectedArchive.title }}</h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              class="archive-icon-btn"
              aria-label="Cerrar imagen histórica"
              autofocus
            >
              <X :size="20" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div class="archive-modal-stage">
          <button
            type="button"
            class="archive-nav-btn archive-nav-prev"
            aria-label="Imagen histórica anterior"
            @click="stepArchive(-1)"
          >
            <ChevronLeft :size="22" aria-hidden="true" />
          </button>

          <picture :key="selectedArchive.id" class="archive-modal-picture">
            <source v-if="selectedArchive.webp" :srcset="selectedArchive.webp" type="image/webp" />
            <img
              :src="selectedArchive.jpg"
              :alt="selectedArchive.title"
              :width="selectedArchive.width"
              :height="selectedArchive.height"
              class="archive-modal-img"
            />
          </picture>

          <button
            type="button"
            class="archive-nav-btn archive-nav-next"
            aria-label="Siguiente imagen histórica"
            @click="stepArchive(1)"
          >
            <ChevronRight :size="22" aria-hidden="true" />
          </button>
        </div>

        <p class="archive-modal-desc">{{ selectedArchive.caption }}</p>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.heritage-section {
  background: var(--white);
  padding-block: clamp(4rem, 6.5vw, 6.25rem);
}

/* Section Header */
.heritage-header {
  text-align: center;
  max-inline-size: 46rem;
  margin-inline: auto;
  margin-block-end: clamp(2.5rem, 4.5vw, 3.75rem);
}

.heritage-eyebrow {
  color: var(--gold-700);
  margin-block-end: 0.75rem;
}

.heritage-title {
  font-size: var(--text-h2);
  font-weight: 300;
  letter-spacing: 0.08em;
  color: var(--navy-900);
}

.heritage-subtitle {
  margin-block-start: 1rem;
  font-weight: 300;
  color: var(--text-secondary);
}

/* Shared Interactive Image Triggers */
.media-trigger {
  position: relative;
  display: block;
  inline-size: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: start;
  cursor: pointer;
}

.zoom-pill {
  position: absolute;
  inset-block-end: 0.9rem;
  inset-inline-end: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.85rem;
  background: rgba(11, 28, 56, 0.9);
  border: 1px solid var(--gold-400);
  color: var(--gold-200);
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition:
    background-color var(--transition-smooth),
    color var(--transition-smooth);
}

.media-trigger:hover .zoom-pill,
.media-trigger:focus-visible .zoom-pill {
  background: var(--gold-400);
  color: var(--navy-950);
}

.zoom-pill-subtle {
  opacity: 0.9;
}

/* Chapter 1: Archival Panorama & Navy Plaque */
.archive-showcase {
  margin-block-end: clamp(3.5rem, 6vw, 5.25rem);
  border: 1px solid var(--navy-900);
  background: var(--navy-950);
  box-shadow: var(--shadow-editorial);
}

.archive-panorama-trigger {
  overflow: hidden;
  background: var(--navy-950);
}

.archive-panorama-img {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 1800 / 646;
  object-fit: cover;
  filter: contrast(1.03);
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.archive-panorama-trigger:hover .archive-panorama-img {
  transform: scale(1.025);
}

.archive-plaque {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1.25rem, 3vw, 2.5rem);
  padding: clamp(1.35rem, 2.8vw, 2rem) clamp(1.5rem, 4vw, 3.5rem);
  background: var(--navy-900);
  border-block-start: 1px solid var(--gold-500);
  color: var(--white);
}

.archive-plaque-year {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 3.5vw, 3rem);
  font-weight: 400;
  line-height: 1;
  color: var(--gold-300);
  padding-inline-end: clamp(1.25rem, 2.5vw, 2rem);
  border-inline-end: 1px solid rgba(212, 175, 55, 0.45);
  flex-shrink: 0;
}

.archive-plaque-quote {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 0.98rem + 0.65vw, 1.5rem);
  font-weight: 400;
  line-height: 1.38;
  color: var(--white);
  max-inline-size: 56ch;
}

.archive-plaque-quote em {
  color: var(--gold-300);
  font-style: italic;
}

/* Chapter 2 & 3 Shared Split Layout */
.story-chapter {
  display: grid;
  align-items: center;
  gap: clamp(2.25rem, 5vw, 4.75rem);
  margin-block-end: clamp(3.75rem, 6.5vw, 5.5rem);
}

.chapter-anniversary {
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
  padding-block: clamp(1.5rem, 3vw, 2.5rem);
  border-block-end: 1px solid var(--border-subtle);
}

.chapter-die {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
}

.anniversary-visual {
  display: grid;
  place-items: center;
}

.emblem-frame {
  max-inline-size: 28rem;
  padding: clamp(0.75rem, 2vw, 1.25rem);
  background: var(--white);
  transition: transform var(--transition-smooth);
}

.emblem-frame:hover {
  transform: translateY(-3px);
}

.emblem-img {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 1200 / 702;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.chapter-copy {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.chapter-copy-accented {
  padding-inline-start: clamp(1.25rem, 2.5vw, 2rem);
  border-inline-start: 2px solid var(--gold-500);
}

.chapter-eyebrow {
  color: var(--gold-700);
}

.chapter-lead-display {
  font-size: clamp(2rem, 1.5rem + 1.8vw, 3rem);
  font-weight: 300;
  line-height: 1.08;
  color: var(--navy-900);
}

.chapter-heading {
  font-size: clamp(1.7rem, 1.35rem + 1.1vw, 2.3rem);
  font-weight: 300;
  line-height: 1.14;
  color: var(--navy-900);
}

.chapter-body-lg {
  font-size: clamp(1.06rem, 1rem + 0.25vw, 1.2rem);
  font-weight: 300;
  line-height: 1.72;
  color: var(--text-secondary);
  max-inline-size: 52ch;
}

.chapter-body {
  font-size: 1rem;
  font-weight: 300;
  line-height: 1.74;
  color: var(--text-secondary);
  max-inline-size: 54ch;
}

.chapter-body strong,
.chapter-body-lg strong {
  font-weight: 500;
  color: var(--navy-900);
}

/* Micro-facts strip */
.heritage-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-block-start: 0.75rem;
  padding-block-start: 1.25rem;
  border-block-start: 1px solid var(--border-gold);
}

.heritage-fact {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.heritage-fact dt {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 500;
  line-height: 1.1;
  color: var(--navy-900);
}

.heritage-fact dd {
  font-size: 0.78rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--gold-700);
}

/* Chapter 3: 1946 Die Frame */
.die-figure {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.die-frame {
  padding: clamp(0.75rem, 1.8vw, 1.15rem);
  background: var(--white);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-editorial);
  overflow: hidden;
  transition: border-color var(--transition-smooth), box-shadow var(--transition-smooth);
}

.die-frame:hover {
  border-color: var(--gold-500);
  box-shadow: var(--shadow-editorial-hover);
}

.die-img {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 1400 / 993;
  object-fit: contain;
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.die-frame:hover .die-img {
  transform: scale(1.03);
}

.editorial-caption {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-inline: 0.25rem;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.editorial-caption strong {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--navy-900);
}

/* Chapter 4: Workshop Mosaic & Manifesto */
.workshop-chapter {
  margin-block-end: 4rem;
}

.workshop-head {
  text-align: center;
  margin-block-end: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.workshop-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  margin-block-end: clamp(1.75rem, 3vw, 2.5rem);
}

.workshop-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.workshop-frame {
  border: 1px solid var(--border-dark);
  background: var(--navy-950);
  overflow: hidden;
  box-shadow: var(--shadow-editorial);
}

.workshop-img {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: center;
  transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
}

.workshop-frame:hover .workshop-img {
  transform: scale(1.04);
}

/* Manifesto Navy Band */
.manifesto-band {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 3rem);
  padding: clamp(2rem, 4vw, 3rem) clamp(1.75rem, 4vw, 3.25rem);
  background: linear-gradient(135deg, var(--navy-950) 0%, var(--navy-900) 100%);
  border: 1px solid var(--gold-500);
  color: var(--white);
}

.manifesto-copy {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.manifesto-headline {
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 1.2rem + 0.95vw, 2.05rem);
  font-weight: 400;
  line-height: 1.25;
  color: var(--white);
}

.manifesto-headline span {
  color: var(--gold-300);
}

.manifesto-text {
  font-size: 0.98rem;
  font-weight: 300;
  line-height: 1.72;
  color: var(--text-on-dark-muted);
  max-inline-size: 64ch;
}

.manifesto-action {
  flex-shrink: 0;
}

/* Quality Pillars */
.pillars-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--navy-900);
  margin-block-end: 4rem;
}

.pillar-box {
  padding: 2rem 1.75rem;
  background: var(--white-soft);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.pillar-box:not(:last-child) {
  border-inline-end: 1px solid var(--border-subtle);
}

.pillar-icon {
  color: var(--gold-700);
}

.pillar-box h3 {
  font-size: 1.3rem;
  color: var(--navy-900);
}

.pillar-box p {
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--text-secondary);
}

/* Timeline Cards */
.editorial-block {
  margin-block-end: 4rem;
}

.editorial-head {
  text-align: center;
  margin-block-end: 2.25rem;
}

.editorial-title {
  font-size: var(--text-h2);
  font-weight: 300;
  color: var(--navy-900);
}

.editorial-sub {
  margin-block-start: 0.9rem;
  font-weight: 300;
  color: var(--text-secondary);
}

.timeline-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.timeline-card {
  padding: 1.65rem;
  border: 1px solid var(--border-subtle);
  background: var(--white);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: border-color var(--transition-smooth);
}

.timeline-card:hover {
  border-color: var(--gold-500);
}

.timeline-year {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-700);
}

.timeline-card-title {
  font-size: 1.3rem;
  color: var(--navy-900);
}

.timeline-card-text {
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--text-secondary);
}

/* Legacy Directory */
.directory-band {
  padding: 2.25rem;
  background: var(--navy-900);
  color: var(--white);
  border: 1px solid var(--gold-500);
}

.directory-heading {
  font-size: 1.65rem;
  font-weight: 300;
  color: var(--gold-300);
  text-align: center;
  margin-block-end: 1.75rem;
}

.directory-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
}

.directory-col h4 {
  font-family: var(--font-sans);
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-300);
  padding-block-end: 0.65rem;
  margin-block-end: 0.85rem;
  border-block-end: 1px solid rgba(212, 175, 55, 0.35);
}

.directory-col ul {
  display: grid;
  gap: 0.4rem;
}

.directory-col li {
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--text-on-dark-muted);
}

/* Interactive Archive Lightbox (<dialog>) */
.archive-modal {
  inline-size: min(94vw, 66rem);
  padding: clamp(1rem, 2.4vw, 1.5rem);
}

.archive-modal-inner {
  display: grid;
  gap: 1rem;
}

.archive-modal-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.archive-modal-heading-group {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.archive-modal-counter {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-400);
}

.archive-modal-title {
  font-size: clamp(1.25rem, 1rem + 0.8vw, 1.65rem);
  color: var(--white);
}

.archive-icon-btn,
.archive-nav-btn {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.5rem;
  min-block-size: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: rgba(6, 18, 36, 0.85);
  color: var(--gold-300);
  cursor: pointer;
  transition: background-color var(--transition-smooth), color var(--transition-smooth);
}

.archive-icon-btn:hover,
.archive-nav-btn:hover {
  background: var(--gold-400);
  color: var(--navy-950);
}

.archive-modal-stage {
  position: relative;
  display: grid;
  place-items: center;
  min-block-size: 16rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(212, 175, 55, 0.22);
  padding: 0.75rem;
}

.archive-modal-picture {
  display: grid;
  place-items: center;
  inline-size: 100%;
}

.archive-modal-img {
  max-block-size: 68dvb;
  inline-size: auto;
  max-inline-size: 100%;
  object-fit: contain;
  background: var(--white);
}

.archive-nav-btn {
  position: absolute;
  inset-block-start: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.archive-nav-prev {
  inset-inline-start: 0.75rem;
}

.archive-nav-next {
  inset-inline-end: 0.75rem;
}

.archive-modal-desc {
  color: var(--text-on-dark-muted);
  font-size: 0.92rem;
  line-height: 1.6;
  max-inline-size: 72ch;
}

/* Progressive Enhancement: Compositor-only Scroll Entry Animation */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes heritage-enter {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .heritage-reveal {
      animation: heritage-enter auto linear backwards;
      animation-timeline: view();
      animation-range: entry 0% entry 35%;
    }
  }
}

/* Responsive Breakpoints */
@media (max-width: 960px) {
  .chapter-anniversary,
  .chapter-die,
  .manifesto-band {
    grid-template-columns: 1fr;
  }

  .manifesto-action {
    justify-self: start;
  }
}

@media (max-width: 900px) {
  .workshop-grid,
  .pillars-row,
  .timeline-cards,
  .directory-grid {
    grid-template-columns: 1fr;
  }

  .pillar-box:not(:last-child) {
    border-inline-end: 0;
    border-block-end: 1px solid var(--border-subtle);
  }
}

@media (max-width: 640px) {
  .archive-plaque {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }

  .archive-plaque-year {
    padding-inline-end: 0;
    border-inline-end: 0;
    padding-block-end: 0.5rem;
    border-block-end: 1px solid rgba(212, 175, 55, 0.45);
  }

  .heritage-facts {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }

  .chapter-copy-accented {
    padding-inline-start: 1rem;
  }
}
</style>
