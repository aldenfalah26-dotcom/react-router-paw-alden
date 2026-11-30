import { Link } from 'react-router'

export function ProductList() {
  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Katalog Produk</h2>
        <p className="section-intro">
          Halaman daftar produk (pencarian, filter kategori, sorting, dan pagination akan
          ditambahkan pada Fase 3).
        </p>
      </div>

      <div className="hero-actions">
        <Link to="/produk/1" className="button">
          Uji Dynamic Route: Lihat Produk #1
        </Link>
        <Link to="/produk/2" className="button button-secondary">
          Lihat Produk #2
        </Link>
      </div>
    </section>
  )
}