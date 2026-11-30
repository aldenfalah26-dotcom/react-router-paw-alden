import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="card section-card">
      <div className="state-box">
        <span className="eyebrow">404 Not Found</span>
        <h2>Halaman Tidak Ditemukan</h2>
        <p className="section-intro">
          Alamat URL yang kamu buka tidak tersedia di Alden Store Katalog.
        </p>
        <Link to="/" className="button">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  )
}