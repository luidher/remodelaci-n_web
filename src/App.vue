<script setup>
import { ref } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import HeroShowcase from './components/HeroShowcase.vue'
import EditorialBanners from './components/EditorialBanners.vue'
import CatalogSection from './components/CatalogSection.vue'
import RunningMarquee from './components/RunningMarquee.vue'
import GemstoneSelector from './components/GemstoneSelector.vue'
import ExperienceBanner from './components/ExperienceBanner.vue'
import HeritageSection from './components/HeritageSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
import Ring3DModal from './components/Ring3DModal.vue'
import { RINGS_CATALOG } from './data/ringsCatalog.js'

const activeModalProduct = ref(null)
const activeCategory = ref('all')
const quoteNote = ref('')

function openModal(product) {
  activeModalProduct.value = product
}

function openDefaultStudio() {
  activeModalProduct.value = RINGS_CATALOG[0]
}

function openCustom3D({ metalId, gemId }) {
  const base = RINGS_CATALOG[0]
  activeModalProduct.value = {
    ...base,
    metalId,
    gemId
  }
}

function handleSelectCategory(categoryId) {
  activeCategory.value = categoryId
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
}

function closeModal() {
  activeModalProduct.value = null
}

function handleQuoteFromModal({ product, metalName, gemName }) {
  quoteNote.value = `Interés en ${product.name} (${metalName}${product.isSignet ? '' : `, ${gemName}`}).`
  document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
}

function handleQuoteFromCard(product) {
  quoteNote.value = `Solicito cotización del modelo ${product.name} (${product.categoryLabel}).`
  document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <a href="#contenido-principal" class="skip-link visually-hidden">Ir al contenido principal</a>

  <HeaderNav @open-studio="openDefaultStudio" />

  <main id="contenido-principal" tabindex="-1">
    <HeroShowcase @open-studio="openDefaultStudio" />
    <EditorialBanners @select-category="handleSelectCategory" @open-modal="openModal" />
    <CatalogSection
      v-model:active-category="activeCategory"
      @open-modal="openModal"
      @quote-product="handleQuoteFromCard"
    />
    <RunningMarquee />
    <GemstoneSelector @open-custom-3d="openCustom3D" />
    <ExperienceBanner @open-studio="openDefaultStudio" />
    <HeritageSection />
    <ContactSection :preselected-note="quoteNote" />
  </main>

  <FooterSection />

  <Ring3DModal
    :product="activeModalProduct"
    @close="closeModal"
    @quote="handleQuoteFromModal"
  />
</template>
