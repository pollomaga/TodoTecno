import { ArrowRight, Cpu, Laptop, Monitor, Wrench } from 'lucide-react'
import Button from '../ui/Button'

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__content">
        <p className="section-label">TodoTecno</p>

        <h1>
          Tecnología, venta y servicio técnico en un solo lugar
        </h1>

        <p className="hero__description">
          Equipos, periféricos, notebooks, PC gamer, PC de oficina y soporte
          técnico especializado para que tu tecnología funcione como tiene que
          funcionar.
        </p>

        <div className="hero__actions">
          <Button href="#productos">
            Ver productos
            <ArrowRight size={20} />
          </Button>

          <Button href="#servicios" variant="secondary">
            Servicio técnico
          </Button>
        </div>
      </div>

      <div className="hero__panel" aria-label="Categorias destacadas">
        <div className="hero__panel-header">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="hero__grid">
          <article>
            <Cpu size={34} />
            <strong>PC Gamer</strong>
            <span>Armado y actualización</span>
          </article>

          <article>
            <Laptop size={34} />
            <strong>Notebooks</strong>
            <span>Venta y reparación</span>
          </article>

          <article>
            <Monitor size={34} />
            <strong>Monitores</strong>
            <span>Gaming y oficina</span>
          </article>

          <article>
            <Wrench size={34} />
            <strong>Soporte</strong>
            <span>Diagnóstico técnico</span>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Hero
