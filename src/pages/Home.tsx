import { Link } from 'react-router'

export function Home() {
  return (
    <div>
      <section className="card hero-box">
        <span className="eyebrow">Tugas Pertemuan 8 • Pengembangan Aplikasi Web</span>
        <h1>
          Jelajahi Produk di <span>Alden Store Katalog</span>
        </h1>
        <p className="hero-description">
          Aplikasi katalog produk interaktif berbasis React, TypeScript, dan React Router.
          Dikembangkan oleh <strong>Alden Shalih Falah</strong> (NIM: 1247050050), mahasiswa
          Teknik Informatika UIN Sunan Gunung Djati Bandung.
        </p>
        <div className="hero-actions">
          <Link to="/produk" className="button">
            Buka Katalog Produk
          </Link>
          <Link to="/tentang" className="button button-secondary">
            Penjelasan Teknis
          </Link>
        </div>
      </section>

      <section className="info-grid" aria-label="Ringkasan fitur aplikasi">
        <article className="info-box">
          <p className="info-label">Client-Side Routing</p>
          <h3>Navigasi Multi-Halaman</h3>
          <p>
            Berpindah antara Beranda, Katalog, Detail Produk, Favorit, dan Tentang secara instan
            tanpa reload halaman penuh.
          </p>
        </article>

        <article className="info-box">
          <p className="info-label">Public API & Custom Hook</p>
          <h3>Data Real-Time DummyJSON</h3>
          <p>
            Mengambil katalog produk lewat service terpisah dan custom hook dengan penanganan
            loading, error, serta pencarian URL.
          </p>
        </article>

        <article className="info-box">
          <p className="info-label">Global State & Form</p>
          <h3>Favorit & Catatan Lokal</h3>
          <p>
            Simpan produk favorit dan catatan pribadi dengan validasi input yang tersimpan
            otomatis di browser.
          </p>
        </article>
      </section>
    </div>
  )
}