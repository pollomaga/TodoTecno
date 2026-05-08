import {
  Gamepad2,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  PcCase,
  Wrench,
} from 'lucide-react'

const categories = [
  {
    title: 'PC de oficina',
    description: 'Equipos listos para trabajo, estudio y administración.',
    icon: PcCase,
  },
  {
    title: 'PC gamer',
    description: 'Torres con buena refrigeración, potencia y posibilidad de upgrade.',
    icon: Gamepad2,
  },
  {
    title: 'Periféricos',
    description: 'Teclados, mouse, auriculares, webcams y accesorios.',
    icon: Keyboard,
  },
  {
    title: 'Monitores',
    description: 'Pantallas para gaming, oficina, diseño y productividad.',
    icon: Monitor,
  },
  {
    title: 'Notebooks',
    description: 'Venta, mantenimiento, cambio de piezas y puesta a punto.',
    icon: Laptop,
  },
  {
    title: 'Servicio técnico',
    description: 'Diagnóstico, reparación, limpieza y soporte para tus equipos.',
    icon: Wrench,
  },
]

function Menu() {
  return (
    <section className="menu-section" id="categorias">
      <div className="section-heading">
        <p className="section-label">Categorías</p>
        <h2>Todo lo que necesitás para tu setup</h2>
      </div>

      <div className="menu-grid">
        {categories.map((category) => {
          const Icon = category.icon

          return (
            <article className="menu-card" key={category.title}>
              <div className="menu-card__icon">
                <Icon size={32} />
              </div>

              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Menu
