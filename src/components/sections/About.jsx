import { CheckCircle2, Cpu, ShieldCheck, Sparkles } from 'lucide-react'

function About() {
  return (
    <section className="about-section" id="nosotros">
      <div className="about-section__content">
        <p className="section-label">Sobre TodoTecno</p>

        <h2>Informática, soporte y tecnología con atención cercana</h2>

        <p>
          TodoTecno es una empresa dedicada a la venta de equipos, periféricos
          y soluciones informáticas, además de brindar servicio técnico para PC
          de torre y notebooks.
        </p>

        <p>
          El objetivo es simple: ayudarte a elegir mejor, reparar con criterio
          y mantener tus equipos funcionando de forma rápida, estable y segura.
        </p>

        <div className="about-section__features">
          <div>
            <CheckCircle2 size={22} />
            <span>Asesoramiento antes de comprar</span>
          </div>

          <div>
            <CheckCircle2 size={22} />
            <span>Diagnóstico claro y presupuesto previo</span>
          </div>

          <div>
            <CheckCircle2 size={22} />
            <span>Soluciones para hogar, oficina y gaming</span>
          </div>
        </div>
      </div>

      <div className="about-section__panel">
        <article>
          <Cpu size={34} />
          <strong>Venta de equipos</strong>
          <span>PC de oficina, PC gamer, notebooks y componentes.</span>
        </article>

        <article>
          <ShieldCheck size={34} />
          <strong>Soporte confiable</strong>
          <span>Mantenimiento, instalación y optimización.</span>
        </article>

        <article>
          <Sparkles size={34} />
          <strong>Mejoras y upgrades</strong>
          <span>Más velocidad, mejor rendimiento y mayor vida útil.</span>
        </article>
      </div>
    </section>
  )
}

export default About
