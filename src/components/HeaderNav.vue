<script setup>
import { ref } from 'vue'
import { Phone, Search, Menu, X, Instagram, Facebook, MessageCircle, RotateCw } from 'lucide-vue-next'

const emit = defineEmits(['open-studio'])
const mobileDialogRef = ref(null)

function openMobileMenu() {
  mobileDialogRef.value?.showModal()
}

function closeMobileMenu() {
  mobileDialogRef.value?.close()
}

function scrollToSearch() {
  document.getElementById('ring-search')?.focus()
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
}

const navLinks = [
  { href: '#inicio', label: 'De La Riva' },
  { href: '#colecciones-destacadas', label: 'Colecciones' },
  { href: '#catalogo', label: 'Catálogo 360°' },
  { href: '#gemas', label: 'Gemas y Metales' },
  { href: '#historia', label: 'Nuestra Historia' },
  { href: '#contacto', label: 'Contáctenos' }
]
</script>

<template>
  <header class="site-header">
    <!-- Top Info Strip (Dark Navy & Gold) -->
    <div class="announcement-bar">
      <div class="container announcement-inner">
        <span>Pioneros en Guatemala y Centroamérica desde 1946 · Garantía para toda la Vida</span>
        <a href="tel:+50224104000" class="announcement-phone">
          <Phone :size="13" aria-hidden="true" />
          <span>+(502) 2410-4000</span>
        </a>
      </div>
    </div>

    <!-- Aristos-style Two-Row Centered White Header -->
    <div class="header-main">
      <div class="container">
        <div class="header-top-row">
          <div class="header-left-tools">
            <button
              type="button"
              class="mobile-menu-btn"
              aria-label="Abrir menú de navegación"
              @click="openMobileMenu"
            >
              <Menu :size="22" aria-hidden="true" />
            </button>

            <div class="social-row" aria-label="Redes sociales De La Riva">
              <a
                href="https://www.facebook.com/industriasdelariva"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-circle"
                aria-label="Facebook de Industrias De La Riva"
              >
                <Facebook :size="15" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/anillosdelariva/"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-circle"
                aria-label="Instagram de Anillos De La Riva"
              >
                <Instagram :size="15" aria-hidden="true" />
              </a>
              <a
                href="https://bit.ly/2ROpa6B"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-circle"
                aria-label="WhatsApp de Industrias De La Riva"
              >
                <MessageCircle :size="15" aria-hidden="true" />
              </a>
            </div>
          </div>

          <a href="#inicio" class="brand-center" aria-label="Industrias De La Riva — Inicio">
            <span class="brand-wordmark">DE LA RIVA</span>
            <span class="brand-divider" aria-hidden="true"></span>
            <span class="brand-sub">JOYEROS · DESDE 1886</span>
          </a>

          <div class="header-right-tools">
            <button
              type="button"
              class="tool-icon-btn"
              aria-label="Buscar anillos en el catálogo"
              @click="scrollToSearch"
            >
              <Search :size="18" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="studio-header-btn"
              @click="emit('open-studio')"
            >
              <RotateCw :size="14" aria-hidden="true" />
              <span>Estudio 360°</span>
            </button>
          </div>
        </div>

        <nav class="header-bottom-nav" aria-label="Navegación principal">
          <ul class="top-menu-list">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="top-menu-link">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>

    <!-- Mobile Navigation Drawer (<dialog>) -->
    <dialog
      ref="mobileDialogRef"
      class="mobile-drawer"
      closedby="any"
      aria-labelledby="mobile-nav-title"
    >
      <div class="drawer-content">
        <div class="drawer-header">
          <h1 id="mobile-nav-title" class="drawer-title">DE LA RIVA</h1>
          <form method="dialog">
            <button type="submit" class="drawer-close" aria-label="Cerrar menú" autofocus>
              <X :size="20" aria-hidden="true" />
            </button>
          </form>
        </div>

        <nav aria-label="Navegación móvil">
          <ul class="drawer-links">
            <li v-for="link in navLinks" :key="link.href">
              <a :href="link.href" class="drawer-link" @click="closeMobileMenu">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="drawer-actions">
          <button
            type="button"
            class="btn btn-gold"
            @click="closeMobileMenu(); emit('open-studio')"
          >
            <RotateCw :size="15" aria-hidden="true" />
            <span>Abrir Estudio 360°</span>
          </button>
        </div>

        <div class="drawer-footer">
          <a href="tel:+50224104000" class="drawer-contact">+(502) 2410-4000</a>
          <a href="mailto:servicioalcliente@industriasdelariva.com" class="drawer-contact">
            servicioalcliente@industriasdelariva.com
          </a>
        </div>
      </div>
    </dialog>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 50;
  background: var(--white);
  border-block-end: 1px solid var(--navy-900);
}

.announcement-bar {
  background: var(--navy-900);
  color: var(--white);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.announcement-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.45rem;
}

.announcement-phone {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--gold-300);
  text-decoration: none;
  font-weight: 500;
}

.header-main {
  background: var(--white);
}

.header-top-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  padding-block: 1rem 0.75rem;
}

.header-left-tools {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.social-row {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.icon-circle {
  display: inline-grid;
  place-items: center;
  inline-size: 2.1rem;
  block-size: 2.1rem;
  border-radius: 50%;
  border: 1px solid rgba(11, 28, 56, 0.22);
  color: var(--navy-900);
  transition: background-color var(--transition-smooth), border-color var(--transition-smooth), color var(--transition-smooth);
}

.icon-circle:hover {
  background: var(--navy-900);
  border-color: var(--navy-900);
  color: var(--gold-300);
}

.brand-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: var(--navy-900);
}

.brand-wordmark {
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 1.25rem + 0.8vw, 2.05rem);
  font-weight: 500;
  letter-spacing: 0.16em;
  line-height: 1;
  color: var(--navy-900);
}

.brand-divider {
  inline-size: 4.5rem;
  block-size: 1px;
  background: var(--gold-500);
  margin-block: 0.35rem 0.25rem;
}

.brand-sub {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.24em;
  color: var(--gold-700);
}

.header-right-tools {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
}

.tool-icon-btn {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.4rem;
  min-block-size: 2.4rem;
  border: 1px solid rgba(11, 28, 56, 0.18);
  border-radius: 50%;
  background: transparent;
  color: var(--navy-900);
  cursor: pointer;
  transition: border-color var(--transition-smooth), color var(--transition-smooth);
}

.tool-icon-btn:hover {
  border-color: var(--gold-500);
  color: var(--gold-700);
}

.studio-header-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-block-size: 2.4rem;
  padding: 0.45rem 1.05rem;
  border: 1px solid var(--navy-900);
  border-radius: var(--radius-xs);
  background: var(--navy-900);
  color: var(--gold-300);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--transition-smooth), border-color var(--transition-smooth);
}

.studio-header-btn:hover {
  background: var(--navy-800);
  border-color: var(--gold-500);
}

.header-bottom-nav {
  border-block-start: 1px solid var(--border-subtle);
}

.top-menu-list {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1.25rem, 2.5vw, 2.6rem);
  padding-block: 0.72rem;
}

.top-menu-link {
  position: relative;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--navy-900);
  text-decoration: none;
  padding-block: 0.25rem;
  transition: color var(--transition-smooth);
}

.top-menu-link::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  block-size: 1px;
  background: var(--gold-500);
  transform: scaleX(0);
  transition: transform var(--transition-smooth);
}

.top-menu-link:hover {
  color: var(--gold-700);
}

.top-menu-link:hover::after {
  transform: scaleX(1);
}

.mobile-menu-btn {
  display: none;
  place-items: center;
  min-inline-size: 2.6rem;
  min-block-size: 2.6rem;
  border: 1px solid rgba(11, 28, 56, 0.2);
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--navy-900);
  cursor: pointer;
}

.mobile-drawer {
  inline-size: min(88vw, 24rem);
  margin-inline-end: 0;
  margin-block: 0;
  block-size: 100dvb;
  max-block-size: 100dvb;
  border-inline-start: 1px solid var(--border-gold);
}

.drawer-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  block-size: 100%;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block-end: 1rem;
  border-block-end: 1px solid rgba(212, 175, 55, 0.25);
}

.drawer-title {
  font-size: 1.55rem;
  letter-spacing: 0.14em;
  color: var(--gold-300);
}

.drawer-close {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.5rem;
  min-block-size: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: transparent;
  color: var(--gold-300);
  cursor: pointer;
}

.drawer-links {
  display: grid;
  gap: 0.25rem;
}

.drawer-link {
  display: block;
  padding: 0.85rem 0.25rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--white);
  text-decoration: none;
  border-block-end: 1px solid rgba(255, 255, 255, 0.1);
}

.drawer-actions .btn {
  inline-size: 100%;
}

.drawer-footer {
  margin-block-start: auto;
  display: grid;
  gap: 0.35rem;
  font-size: 0.875rem;
  color: var(--text-on-dark-muted);
}

.drawer-contact {
  text-decoration: none;
}

@media (max-width: 960px) {
  .header-bottom-nav,
  .social-row,
  .studio-header-btn {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-grid;
  }
}

@media (max-width: 640px) {
  .announcement-bar {
    display: none;
  }
}
</style>
