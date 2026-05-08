import { useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { menuItems } from '../../data/menuItems'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <header className="navbar">
      <a href="#inicio" className="navbar__logo" aria-label="Ir al inicio">
        <span>Todo</span>
        <span className="navbar__logo-accent">Tecno</span>
      </a>

      <div className="navbar__actions">
        <label className="navbar__search">
          <Search size={24} />
          <input
            type="search"
            placeholder="Buscar..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <button
          className="navbar__menu-button"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir categorías"
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
          <span>Categoría</span>
        </button>
      </div>

      <nav className={`navbar__dropdown ${isMenuOpen ? 'navbar__dropdown--open' : ''}`}>
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <a
              href={item.href}
              key={item.id}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))
        ) : (
          <p>No hay categorías</p>
        )}
      </nav>
    </header>
  )
}

export default Navbar
