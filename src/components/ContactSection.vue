<script setup>
import { ref, watch } from 'vue'
import { Mail, Send, CheckCircle2, Phone, MapPin, MessageCircle } from 'lucide-vue-next'

const props = defineProps({
  preselectedNote: {
    type: String,
    default: ''
  }
})

const fullName = ref('')
const email = ref('')
const phone = ref('')
const ringCategory = ref('Anillos de Graduación')
const details = ref('')
const submitted = ref(false)

watch(
  () => props.preselectedNote,
  (val) => {
    if (val) {
      details.value = val
      submitted.value = false
    }
  }
)

function submitForm() {
  submitted.value = true
}
</script>

<template>
  <!-- Aristos newsletter/consultation horizontal bar + quote details -->
  <section id="contacto" class="contact-section">
    <div class="container">
      <div class="contact-banner-row">
        <div class="contact-intro">
          <div class="contact-icon-wrap" aria-hidden="true">
            <Mail :size="40" stroke-width="1.2" />
          </div>
          <div>
            <h2 class="contact-title">Solicita tu Cotización o Asesoría Privada</h2>
            <p class="contact-lead">
              Atención personalizada para colegios, universidades y piezas de alta joyería en
              Guatemala y Centroamérica.
            </p>
          </div>
        </div>

        <div class="contact-channels">
          <a href="tel:+50224104000" class="channel-item">
            <Phone :size="16" aria-hidden="true" />
            <span>+(502) 2410-4000</span>
          </a>
          <a
            href="https://bit.ly/2ROpa6B"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-navy"
          >
            <MessageCircle :size="16" aria-hidden="true" />
            <span>WhatsApp Oficial</span>
          </a>
        </div>
      </div>

      <div class="form-shell">
        <div v-if="submitted" class="form-success" role="status" aria-live="polite">
          <CheckCircle2 :size="36" class="success-icon" aria-hidden="true" />
          <h3>Solicitud Registrada</h3>
          <p>
            Gracias, <strong>{{ fullName }}</strong>. Hemos preparado tu consulta para
            <strong>{{ ringCategory }}</strong>. También puedes comunicarte al
            <a href="tel:+50224104000">+(502) 2410-4000</a>.
          </p>
          <button type="button" class="btn btn-outline-navy" @click="submitted = false">
            Enviar otra consulta
          </button>
        </div>

        <form v-else class="quote-form" @submit.prevent="submitForm">
          <div class="form-grid">
            <div class="field-group">
              <label for="quote-name">Nombre completo</label>
              <input
                id="quote-name"
                v-model="fullName"
                type="text"
                autocomplete="name"
                required
                placeholder="Ej. María Fernanda López"
              />
            </div>

            <div class="field-group">
              <label for="quote-email">Correo electrónico</label>
              <input
                id="quote-email"
                v-model="email"
                type="email"
                autocomplete="email"
                required
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div class="field-group">
              <label for="quote-phone">Teléfono / WhatsApp</label>
              <input
                id="quote-phone"
                v-model="phone"
                type="tel"
                autocomplete="tel"
                placeholder="+502 0000-0000"
              />
            </div>

            <div class="field-group">
              <label for="quote-category">Colección</label>
              <select id="quote-category" v-model="ringCategory">
                <option>Anillos de Graduación</option>
                <option>Argollas de Matrimonio</option>
                <option>Anillos de Compromiso</option>
                <option>Anillos Heráldicos</option>
                <option>Joyería de 15 y 18 Años</option>
                <option>Artículos Empresariales</option>
              </select>
            </div>
          </div>

          <div class="field-group">
            <label for="quote-details">Modelo, kilataje, gema o institución</label>
            <textarea
              id="quote-details"
              v-model="details"
              rows="2"
              placeholder="Indícanos el modelo 3D configurado, talla o año de promoción…"
            ></textarea>
          </div>

          <div class="form-footer-row">
            <span class="location-note">
              <MapPin :size="15" aria-hidden="true" />
              <span>Guatemala · Servicio a instituciones y clientes particulares</span>
            </span>

            <button type="submit" class="btn btn-navy">
              <Send :size="15" aria-hidden="true" />
              <span>Enviar Solicitud</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--white-soft);
  border-block-start: 1px solid var(--navy-900);
  padding-block: clamp(3rem, 5vw, 4.5rem);
}

.contact-banner-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-block-end: 2rem;
  margin-block-end: 2rem;
  border-block-end: 1px solid var(--border-subtle);
}

.contact-intro {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.contact-icon-wrap {
  color: var(--gold-700);
  flex-shrink: 0;
}

.contact-title {
  font-size: clamp(1.55rem, 1.25rem + 1vw, 2.1rem);
  font-weight: 300;
  color: var(--navy-900);
  margin-block-end: 0.25rem;
}

.contact-lead {
  font-size: 0.94rem;
  font-weight: 300;
  color: var(--text-secondary);
}

.contact-channels {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.channel-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 500;
  color: var(--navy-900);
  text-decoration: none;
}

.form-shell {
  background: var(--white);
  border: 1px solid var(--border-subtle);
  padding: clamp(1.5rem, 3vw, 2.5rem);
}

.quote-form {
  display: grid;
  gap: 1.25rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.15rem;
}

.field-group {
  display: grid;
  gap: 0.35rem;
}

.field-group label {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--navy-900);
}

.field-group input,
.field-group select,
.field-group textarea {
  inline-size: 100%;
  padding: 0.65rem 0.8rem;
  border: 1px solid rgba(11, 28, 56, 0.24);
  border-radius: var(--radius-xs);
  background: var(--white);
  color: var(--navy-900);
  font-size: 0.92rem;
}

.field-group input:focus,
.field-group select:focus,
.field-group textarea:focus {
  border-color: var(--gold-500);
}

.form-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-block-start: 0.25rem;
}

.location-note {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.form-success {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 0.85rem;
  padding: 1.5rem 1rem;
}

.success-icon {
  color: var(--gold-700);
}

@media (max-width: 960px) {
  .form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .contact-intro {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
