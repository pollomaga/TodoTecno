import {
  Cpu,
  Gamepad2,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  PcCase,
} from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'

const products = [
  {
    title: 'PC de oficina',
    description:
      'Equipos pensados para tareas administrativas, estudio, navegación, facturación y trabajo diario.',
    icon: PcCase,
  },
  {
    title: 'PC gamer',
    description:
      'Computadoras armadas con componentes equilibrados para jugar, transmitir y actualizar a futuro.',
    icon: Gamepad2,
  },
  {
    title: 'Notebooks',
    description:
      'Portátiles para uso personal, profesional y educativo, con asesoramiento según necesidad.',
    icon: Laptop,
  },
  {
    title: 'Monitores',
    description:
      'Pantallas para gaming, oficina, diseño, estudio y setups de alto rendimiento.',
    icon: Monitor,
  },
  {
    title: 'Teclados',
    description:
      'Opciones mecánicas, inalámbricas, compactas y tradicionales para cada tipo de usuario.',
    icon: Keyboard,
  },
  {
    title: 'Mouse',
    description:
      'Mouse gamer, ergonómicos, inalámbricos y accesorios para mejorar tu escritorio.',
    icon: Mouse,
  },
  {
    title: 'Auriculares',
    description:
      'Modelos para gaming, videollamadas, música y trabajo con buena calidad de sonido.',
    icon: Headphones,
  },
  {
    title: 'Componentes',
    description:
      'Memorias, discos, fuentes, placas, gabinetes y repuestos para actualizar tu equipo.',
    icon: Cpu,
  },
]

function Products() {
  return (
    <section className="products-section" id="productos">
      <div className="section-heading section-heading--center">
        <p className="section-label">Productos</p>
        <h2>Venta de equipos, componentes y periféricos</h2>
        <p>
          TodoTecno te ayuda a elegir tecnología según tu presupuesto, tu uso y
          el rendimiento que necesitás.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => {
          const Icon = product.icon

          return (
            <Card className="product-card" key={product.title}>
              <div className="product-card__icon">
                <Icon size={34} />
              </div>

              <h3>{product.title}</h3>
              <p>{product.description}</p>
            </Card>
          )
        })}
      </div>

      <div className="products-section__action">
        <Button href="#contacto">Consultar disponibilidad</Button>
      </div>
    </section>
  )
}

export default Products
