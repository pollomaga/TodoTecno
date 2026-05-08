import { Star } from 'lucide-react'
import Card from '../ui/Card'

const testimonials = [
  {
    name: 'Cliente particular',
    detail: 'Notebook para estudio',
    comment:
      'Me asesoraron con claridad, dejaron la notebook funcionando mucho más rápido y explicaron todo antes de hacer el trabajo.',
  },
  {
    name: 'Emprendimiento local',
    detail: 'PC de oficina',
    comment:
      'Necesitábamos una computadora para trabajar todos los días. Nos recomendaron una opción equilibrada y quedó lista para usar.',
  },
  {
    name: 'Usuario gamer',
    detail: 'Actualización de PC',
    comment:
      'Me ayudaron a mejorar la PC sin gastar de más. Cambiamos disco, memoria y quedó con muy buen rendimiento.',
  },
]

function Testimonials() {
  return (
    <section className="testimonials-section" id="opiniones">
      <div className="section-heading section-heading--center">
        <p className="section-label">Opiniones</p>
        <h2>Confianza para comprar, reparar y actualizar</h2>
        <p>
          Una atención clara hace que elegir tecnología o reparar un equipo sea
          mucho más simple.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <Card className="testimonial-card" key={testimonial.name}>
            <div className="testimonial-card__stars" aria-label="5 estrellas">
              <Star size={19} fill="currentColor" />
              <Star size={19} fill="currentColor" />
              <Star size={19} fill="currentColor" />
              <Star size={19} fill="currentColor" />
              <Star size={19} fill="currentColor" />
            </div>

            <p className="testimonial-card__comment">
              “{testimonial.comment}”
            </p>

            <div>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.detail}</span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
