<script setup>
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-vue-next'
</script>

<template>
  <!-- Aristos 3-column dark navy footer (post-4401) with gold headings & white text -->
  <footer class="aristos-footer">
    <div class="footer-main">
      <div class="container footer-columns">
        <div class="footer-col">
          <h3 class="footer-heading">DE LA RIVA</h3>
          <ul class="footer-list">
            <li>
              <a href="tel:+50224104000" class="footer-link">
                <Phone :size="14" aria-hidden="true" />
                <span>+(502) 2410-4000</span>
              </a>
            </li>
            <li>
              <a href="mailto:servicioalcliente@industriasdelariva.com" class="footer-link">
                <Mail :size="14" aria-hidden="true" />
                <span>servicioalcliente@industriasdelariva.com</span>
              </a>
            </li>
            <li class="footer-static">
              <MapPin :size="14" aria-hidden="true" />
              <span>Guatemala · Centroamérica</span>
            </li>
          </ul>

          <div class="footer-socials" aria-label="Redes sociales">
            <a
              href="https://www.facebook.com/industriasdelariva"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-circle-link"
              aria-label="Facebook"
            >
              <Facebook :size="17" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/anillosdelariva/"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-circle-link"
              aria-label="Instagram"
            >
              <Instagram :size="17" aria-hidden="true" />
            </a>
            <a
              href="https://bit.ly/2ROpa6B"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-circle-link"
              aria-label="WhatsApp"
            >
              <MessageCircle :size="17" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">NOSOTROS</h3>
          <ul class="footer-bullets">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#colecciones-destacadas">Colecciones Distintivas</a></li>
            <li><a href="#historia">Historia desde 1886</a></li>
            <li><a href="#gemas">Gemas y Metales</a></li>
            <li><a href="#contacto">Puntos de Venta y Contacto</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">CATÁLOGO 360°</h3>
          <ul class="footer-bullets">
            <li><a href="#catalogo">Anillos de Graduación</a></li>
            <li><a href="#catalogo">Universitarios y High School</a></li>
            <li><a href="#catalogo">Anillos Heráldicos</a></li>
            <li><a href="#catalogo">Compromiso y Matrimonio</a></li>
            <li><a href="#catalogo">Internacionales y Zamorano</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container bottom-inner">
        <p>© {{ new Date().getFullYear() }} Industrias De La Riva | Todos los derechos reservados</p>
        <p class="bottom-brand">DE LA RIVA · GARANTÍA PARA TODA LA VIDA</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.aristos-footer {
  background: var(--navy-900);
  color: var(--white);
  border-block-start: 1px solid var(--navy-950);
}

.footer-main {
  padding-block: 3.75rem;
}

.footer-columns {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 2.5rem;
}

.footer-heading {
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--gold-300);
  margin-block-end: 1.25rem;
}

.footer-list {
  display: grid;
  gap: 0.65rem;
}

.footer-link,
.footer-static {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.875rem;
  font-weight: 300;
  letter-spacing: 0.03em;
  color: var(--white);
  text-decoration: none;
}

.footer-link:hover {
  color: var(--gold-300);
}

.footer-socials {
  display: flex;
  gap: 0.9rem;
  margin-block-start: 1.75rem;
}

.footer-circle-link {
  display: inline-grid;
  place-items: center;
  inline-size: 3rem;
  block-size: 3rem;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.72);
  color: var(--white);
  transition: border-color var(--transition-smooth), color var(--transition-smooth);
}

.footer-circle-link:hover {
  border-color: var(--gold-300);
  color: var(--gold-300);
}

.footer-bullets {
  display: grid;
  gap: 0.65rem;
}

.footer-bullets a {
  position: relative;
  padding-inline-start: 0.9rem;
  font-size: 0.875rem;
  font-weight: 300;
  letter-spacing: 0.03em;
  color: var(--white);
  text-decoration: none;
}

.footer-bullets a::before {
  content: '•';
  position: absolute;
  inset-inline-start: 0;
  color: var(--gold-400);
}

.footer-bullets a:hover {
  color: var(--gold-300);
}

.footer-bottom {
  background: var(--navy-950);
  border-block-start: 1px solid rgba(212, 175, 55, 0.28);
  padding-block: 1.35rem;
}

.bottom-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.84rem;
  font-weight: 300;
  color: var(--text-on-dark-muted);
}

.bottom-brand {
  letter-spacing: 0.14em;
  color: var(--gold-300);
  font-weight: 500;
}

@media (max-width: 820px) {
  .footer-columns {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
