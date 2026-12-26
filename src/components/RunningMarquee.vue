<script setup>
const statements = [
  'Pioneros desde 1946',
  'Oro Certificado 10K · 14K · 18K',
  'Garantía para Toda la Vida',
  'Inspección Interactiva 360°',
  'Orfebrería Guatemalteca de Autor'
]
</script>

<template>
  <!-- Aristos c-ip-running-line marquee strip -->
  <div class="marquee-band" aria-label="Sellos de calidad De La Riva">
    <div class="marquee-track">
      <div v-for="copy in 2" :key="copy" class="marquee-group" :aria-hidden="copy === 2">
        <span v-for="(item, idx) in statements" :key="`${copy}-${idx}`" class="marquee-item">
          <span class="marquee-text">{{ item }}</span>
          <span class="marquee-diamond" aria-hidden="true">◆</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.marquee-band {
  overflow: hidden;
  background: var(--white);
  border-block: 1px solid var(--navy-900);
  padding-block: 1.15rem;
}

.marquee-track {
  display: flex;
  inline-size: max-content;
  animation: marquee-scroll 28s linear infinite;
}

.marquee-band:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: center;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
  padding-inline-end: 1.5rem;
  font-family: var(--font-sans);
  font-size: clamp(1rem, 0.9rem + 0.4vw, 1.3rem);
  font-weight: 300;
  letter-spacing: 0.04em;
  color: var(--navy-900);
  white-space: nowrap;
}

.marquee-diamond {
  font-size: 0.65em;
  color: var(--gold-500);
}

@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
    flex-wrap: wrap;
    inline-size: 100%;
    justify-content: center;
    gap: 0.75rem;
  }

  .marquee-group[aria-hidden='true'] {
    display: none;
  }
}
</style>
