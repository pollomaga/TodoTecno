import { Cpu, Facebook, Instagram, Mail, MessageCircle } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <a href="#inicio" className="footer__logo">
          <span>Todo</span>
          <span>Tecno</span>
        </a>

        <p>
          Venta de equipos, periféricos, soporte y servicio técnico para PC
          torre y notebooks.
        </p>
      </div>

      <div className="footer__column">
        <h3>Secciones</h3>

        <a href="#inicio">Inicio</a>
        <a href="#categorias">Categorías</a>
        <a href="#productos">Productos</a>
        <a href="#servicios">Servicio técnico</a>
        <a href="#contacto">Contacto</a>
      </div>

      <div className="footer__column">
        <h3>Servicios</h3>

        <a href="#servicios">Diagnóstico técnico</a>
        <a href="#servicios">Reparación de notebooks</a>
        <a href="#servicios">Reparación de PC</a>
        <a href="#servicios">Limpieza y mantenimiento</a>
        <a href="#servicios">Actualizaciones</a>
      </div>

      <div className="footer__column">
        <h3>Contacto</h3>

        <a href="https://wa.me/59800000000" target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          WhatsApp
        </a>

        <a href="mailto:contacto@todotecno.com">
          <Mail size={18} />
          contacto@todotecno.com
        </a>

        <div className="footer__socials">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={21} />
          </a>

          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <Facebook size={21} />
          </a>

          <a href="#inicio" aria-label="TodoTecno">
            <Cpu size={21} />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 TodoTecno. Todos los derechos reservados.</span>
        <span>Informática, venta y servicio técnico.</span>
      </div>
    </footer>
  )
}

export default Footer
