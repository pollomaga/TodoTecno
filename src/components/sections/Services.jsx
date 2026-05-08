import {
  CheckCircle2,
  HardDrive,
  Laptop,
  MonitorCog,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import Button from '../ui/Button'

const services = [
  {
    title: 'Diagnóstico técnico',
    description:
      'Revisión del equipo para detectar fallas de hardware, software, temperatura, disco, memoria o sistema.',
    icon: MonitorCog,
  },
  {
    title: 'Reparación de notebooks',
    description:
      'Solución de problemas de rendimiento, pantalla, teclado, disco, memoria, batería y sistema operativo.',
    icon: Laptop,
  },
  {
    title: 'Reparación de PC torre',
    description:
      'Arreglo, limpieza, cambio de piezas, mejora de rendimiento y revisión completa del gabinete.',
    icon: Wrench,
  },
  {
    title: 'Cambio de discos y memoria',
    description:
      'Actualización a SSD, ampliación de RAM, migración de datos e instalación del sistema.',
    icon: HardDrive,
  },
  {
    title: 'Limpieza y mantenimiento',
    description:
      'Limpieza interna, cambio de pasta térmica, control de temperaturas y prevención de fallas.',
    icon: Sparkles,
  },
  {
    title: 'Instalación y optimización',
    description:
      'Instalación de Windows, drivers, programas esenciales, antivirus y configuración inicial.',
    icon: ShieldCheck,
  },
]

const benefits = [
  'Presupuesto antes de reparar',
  'Explicación clara del problema',
  'Atención para hogar, oficina y gaming',
  'Mejoras reales de rendimiento',
]

function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="services-section__intro">
        <p className="section-label">Servicio técnico</p>

        <h2>Reparación y soporte para PC torre y notebooks</h2>

        <p>
          Si tu equipo está lento, no enciende, levanta temperatura, hace ruido
          o necesita una mejora, TodoTecno puede ayudarte con diagnóstico,
          reparación y mantenimiento.
        </p>

        <div className="services-section__benefits">
          {benefits.map((benefit) => (
            <div key={benefit}>
              <CheckCircle2 size={22} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <Button href="#contacto">Solicitar revisión</Button>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon

          return (
            <article className="service-card" key={service.title}>
              <div className="service-card__icon">
                <Icon size={30} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Services
