import {
  Gamepad2,
  Keyboard,
  Laptop,
  Monitor,
  PcCase,
  Wrench,
} from 'lucide-react'

import pcOficina from '../../assets/images/pc-oficina.jpg'
import pcGamer from '../../assets/images/pc-gamer.jpg'
import perifericos from '../../assets/images/perifericos.jpg'
import monitores from '../../assets/images/monitores.jpg'
import notebooks from '../../assets/images/notebooks.jpg'
import servicioTecnico from '../../assets/images/servicio-tecnico.jpg'

const categories = [
  {
    title: 'PC de oficina',
    description: 'Equipos listos para trabajo, estudio y administración.',
    icon: PcCase,
    image: pcOficina,
  },
  {
    title: 'PC gamer',
    description: 'Torres con buena refrigeración, potencia y posibilidad de upgrade.',
    icon: Gamepad2,
    image: pcGamer,
  },
  {
    title: 'Periféricos',
    description: 'Teclados, mouse, auriculares, webcams y accesorios.',
    icon: Keyboard,
    image: perifericos,
  },
  {
    title: 'Monitores',
    description: 'Pantallas para gaming, oficina, diseño y productividad.',
    icon: Monitor,
    image: monitores,
  },
  {
    title: 'Notebooks',
    description: 'Venta, mantenimiento, cambio de piezas y puesta a punto.',
    icon: Laptop,
    image: notebooks,
  },
  {
    title: 'Servicio técnico',
    description: 'Diagnóstico, reparación, limpieza y soporte para tus equipos.',
    icon: Wrench,
    image: servicioTecnico,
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
            <article className="menu-card menu-card--with-image" key={category.title}>
              <div className="menu-card__content">
                <div className="menu-card__icon">
                  <Icon size={30} />
                </div>

                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>

              <div className="menu-card__image">
                <img src={category.image} alt={category.title} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Menu
