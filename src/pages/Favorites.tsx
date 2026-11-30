import { Link } from 'react-router'

export function Favorites() {
  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Produk Favorit & Catatan Saya</h2>
        <p className="section-intro">
          Daftar produk favorit dan catatan pribadi dari Context API akan ditampilkan di sini.
        </p>
      </div>
      <Link to="/produk" className="button button-secondary">
        Jelajahi Katalog
      </Link>
    </section>
  )
}