import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useFavorites } from '../context/FavoritesContext'

export function Navbar() {
  // Local state: mengatur buka/tutup menu navigasi di layar HP
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  // Global state: membaca jumlah produk favorit dari Context API
  const { favorites } = useFavorites()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <Link to="/" className="brand" onClick={closeMenu}>
          Alden<span>Store.</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-label="Buka atau tutup menu navigasi"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Navigasi utama">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end onClick={closeMenu}>
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink to="/produk" onClick={closeMenu}>
                Katalog
              </NavLink>
            </li>
            <li>
              <NavLink to="/favorit" onClick={closeMenu}>
                Favorit <span className="nav-badge">{favorites.length}</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/tentang" onClick={closeMenu}>
                Tentang
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}