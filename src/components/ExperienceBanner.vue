<script setup>
import { RotateCw } from 'lucide-vue-next'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'

const emit = defineEmits(['open-studio'])
</script>

<template>
  <!-- Aristos banner-experience section with rotating circular SVG seal -->
  <section class="experience-band">
    <div class="container experience-grid">
      <div class="experience-visual">
        <img
          :src="publicAssetUrl('images/rings/soberano-2000.jpg')"
          alt="Anillo Soberano Edición 2000 en oro 14K y zafiro real"
          width="1024"
          height="1024"
          loading="lazy"
          class="experience-photo"
        />

        <!-- Rotating circular badge (c-ip-circle-text) -->
        <svg viewBox="0 0 180 180" class="circle-seal" aria-hidden="true">
          <defs>
            <path
              id="delariva-circle-path"
              d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
            />
          </defs>
          <text class="circle-seal-text">
            <textPath href="#delariva-circle-path" startOffset="0%">
              DE LA RIVA ◆ ALTA ORFEBRERÍA ◆ DESDE 1886 ◆
            </textPath>
          </text>
          <circle cx="90" cy="90" r="36" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.55" />
          <text x="90" y="95" text-anchor="middle" class="circle-seal-center">360°</text>
        </svg>
      </div>

      <div class="experience-copy">
        <p class="section-eyebrow experience-eyebrow">Una Experiencia De La Riva</p>
        <h2 class="experience-title">Vive una experiencia 360° en alta joyería</h2>
        <p class="experience-sub">
          PERSONALIZACIÓN EN ORO 10K · 14K · 18K Y GEMAS SELECCIONADAS CON INSPECCIÓN INTERACTIVA
        </p>
        <div class="experience-cta-wrap">
          <button type="button" class="btn btn-gold" @click="emit('open-studio')">
            <RotateCw :size="15" aria-hidden="true" />
            <span>Abrir Estudio 3D 360°</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience-band {
  background: var(--navy-900);
  color: var(--white);
  border-block: 1px solid var(--gold-500);
  margin-block: 0;
}

.experience-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 5.5rem);
  padding-block: clamp(3rem, 5vw, 4.75rem);
}

.experience-visual {
  position: relative;
  aspect-ratio: 1 / 0.92;
  overflow: hidden;
  border: 1px solid var(--border-gold);
}

.experience-photo {
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
}

.circle-seal {
  position: absolute;
  inset-block-start: 1.5rem;
  inset-inline-end: 1.5rem;
  inline-size: 7.75rem;
  block-size: 7.75rem;
  color: var(--gold-300);
  pointer-events: none;
  animation: rotate-seal 16s linear infinite;
}

.circle-seal-text {
  font-family: var(--font-sans);
  font-size: 11.4px;
  font-weight: 400;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  fill: currentColor;
}

.circle-seal-center {
  font-family: var(--font-display);
  font-size: 1.25rem;
  fill: var(--white);
}

@keyframes rotate-seal {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.experience-eyebrow {
  color: var(--gold-300);
  margin-block-end: 0.9rem;
}

.experience-title {
  font-size: clamp(2rem, 1.5rem + 2vw, 3.35rem);
  font-weight: 300;
  line-height: 1.08;
  color: var(--white);
  margin-block-end: 1.25rem;
}

.experience-sub {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  line-height: 1.6;
  color: var(--text-on-dark-muted);
  max-inline-size: 46ch;
  margin-block-end: 2rem;
}

@media (max-width: 900px) {
  .experience-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .experience-sub {
    margin-inline: auto;
  }

  .circle-seal {
    inline-size: 6.25rem;
    block-size: 6.25rem;
    inset-block-start: 1rem;
    inset-inline-end: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .circle-seal {
    animation: none;
  }
}
</style>
