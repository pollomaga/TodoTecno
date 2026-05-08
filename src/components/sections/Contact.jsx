import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import Button from '../ui/Button'

function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="contact-section__content">
        <p className="section-label">Contacto</p>

        <h2>Consultá por productos, reparaciones o soporte técnico</h2>

        <p>
          Contanos qué necesitás y te orientamos con la mejor opción: compra de
          equipos, periféricos, diagnóstico, reparación o actualización.
        </p>

        <div className="contact-info">
          <div>
            <MessageCircle size={24} />
            <span>WhatsApp</span>
            <strong>+598 00 000 000</strong>
          </div>

          <div>
            <Phone size={24} />
            <span>Teléfono</span>
            <strong>0000 0000</strong>
          </div>

          <div>
            <Mail size={24} />
            <span>Email</span>
            <strong>contacto@todotecno.com</strong>
          </div>

          <div>
            <MapPin size={24} />
            <span>Ubicación</span>
            <strong>Uruguay</strong>
          </div>

          <div>
            <Clock size={24} />
            <span>Horario</span>
            <strong>Lunes a viernes, 9:00 a 18:00</strong>
          </div>
        </div>
      </div>

      <form className="contact-form">
        <div className="contact-form__row">
          <label>
            Nombre
            <input type="text" placeholder="Tu nombre" />
          </label>

          <label>
            Teléfono
            <input type="tel" placeholder="Tu teléfono" />
          </label>
        </div>

        <label>
          Motivo de consulta
          <select defaultValue="">
            <option value="" disabled>
              Seleccionar opción
            </option>
            <option>Comprar equipo</option>
            <option>Consultar periféricos</option>
            <option>Servicio técnico</option>
            <option>Reparación de notebook</option>
            <option>Reparación de PC torre</option>
            <option>Otro</option>
          </select>
        </label>

        <label>
          Mensaje
          <textarea
            rows="5"
            placeholder="Contanos qué necesitás..."
          ></textarea>
        </label>

        <Button>
          Enviar consulta
          <Send size={19} />
        </Button>
      </form>
    </section>
  )
}

export default Contact
