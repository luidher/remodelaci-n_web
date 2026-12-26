<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { RINGS_CATALOG } from '../data/ringsCatalog.js'
import { publicAssetUrl } from '../utils/publicAssetUrl.js'

const emit = defineEmits(['select-category', 'open-modal'])

const featuredBanners = [
  {
    id: 'clasico-1946',
    eyebrow: 'Colección Graduación',
    title: 'Clásico 1946',
    image: publicAssetUrl('images/rings/clasico-1946.jpg'),
    category: 'graduacion'
  },
  {
    id: 'soberano-2000',
    eyebrow: 'Edición Universitaria',
    title: 'Soberano 2000',
    image: publicAssetUrl('images/rings/soberano-2000.jpg'),
    category: 'graduacion'
  },
  {
    id: 'promesa-solitario',
    eyebrow: 'Contigo en tu Boda',
    title: 'Solitario',
    image: publicAssetUrl('images/rings/promesa-solitario.jpg'),
    category: 'bodas'
  },
  {
    id: 'escudo-heraldico',
    eyebrow: 'Alta Orfebrería',
    title: 'Heráldico',
    image: publicAssetUrl('images/rings/escudo-heraldico.jpg'),
    category: 'heraldicos'
  },
  {
    id: 'zamorano-onyx',
    eyebrow: 'Línea Internacional',
    title: 'Zamorano',
    image: publicAssetUrl('images/rings/zamorano-onyx.jpg'),
    category: 'internacional'
  },
  {
    id: 'alianza-matrimonio',
    eyebrow: 'Unión Perpetua',
    title: 'Argollas',
    image: publicAssetUrl('images/rings/alianza-matrimonio.jpg'),
    category: 'bodas'
  }
]

function handleBannerClick(banner) {
  const ring = RINGS_CATALOG.find((r) => r.id === banner.id)
  if (ring) {
    emit('open-modal', ring)
  } else {
    emit('select-category', banner.category)
  }
}
</script>

<template>
  <section id="colecciones-destacadas" class="banners-section">
    <div class="container">
      <div class="banners-header">
        <h2 class="banners-heading heading-diamond">Colecciones Distintivas</h2>
        <p class="banners-lead">
          Piezas forjadas en oro certificado y gemas seleccionadas. Selecciona cualquier colección
          para inspeccionar su modelo en 360 grados.
        </p>
      </div>

      <!-- Aristos c-ip-banners 3-column architectural mosaic -->
      <div class="banners-grid">
        <button
          v-for="item in featuredBanners"
          :key="item.id"
          type="button"
          class="banner-card"
          @click="handleBannerClick(item)"
        >
          <img
            :src="item.image"
            :alt="`Colección ${item.title} — ${item.eyebrow}`"
            width="1024"
            height="1024"
            loading="lazy"
            class="banner-img"
          />
          <div class="banner-scrim" aria-hidden="true"></div>
          <div class="banner-copy">
            <span class="banner-eyebrow">{{ item.eyebrow }}</span>
            <span class="banner-title">{{ item.title }}</span>
            <span class="banner-cta">
              <span>Ver en 360°</span>
              <ArrowRight :size="14" aria-hidden="true" />
            </span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.banners-section {
  background: var(--white);
  padding-block: clamp(3rem, 5vw, 4.75rem);
}

.banners-header {
  text-align: center;
  margin-block-end: 2.5rem;
}

.banners-heading {
  font-size: var(--text-h2);
  font-weight: 300;
  color: var(--navy-900);
}

.banners-lead {
  max-inline-size: 56ch;
  margin-inline: auto;
  margin-block-start: 1.1rem;
  color: var(--text-secondary);
  font-weight: 300;
}

.banners-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.banner-card {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-block-size: 19.5rem;
  padding: 1.75rem;
  border: 1px solid rgba(11, 28, 56, 0.14);
  background: var(--navy-950);
  text-align: start;
  cursor: pointer;
  overflow: hidden;
}

.banner-img {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.banner-card:hover .banner-img {
  transform: scale(1.06);
}

.banner-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(6, 18, 36, 0.08) 0%,
    rgba(6, 18, 36, 0.48) 55%,
    rgba(6, 18, 36, 0.9) 100%
  );
  transition: opacity var(--transition-smooth);
}

.banner-copy {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: var(--white);
}

.banner-eyebrow {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-300);
}

.banner-title {
  font-family: var(--font-display);
  font-size: 1.85rem;
  font-weight: 400;
  line-height: 1.1;
  color: var(--white);
}

.banner-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-block-start: 0.5rem;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-300);
  border-block-end: 1px solid transparent;
  inline-size: fit-content;
  transition: border-color var(--transition-smooth), gap var(--transition-smooth);
}

.banner-card:hover .banner-cta {
  border-block-end-color: var(--gold-300);
  gap: 0.65rem;
}

@media (max-width: 960px) {
  .banners-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .banners-grid {
    grid-template-columns: 1fr;
  }

  .banner-card {
    min-block-size: 16rem;
  }
}
</style>
