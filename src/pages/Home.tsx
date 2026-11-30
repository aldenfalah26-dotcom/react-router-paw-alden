import { Link } from 'react-router'
import { useProducts } from '../hooks/useProducts'
import { useFavorites } from '../context/FavoritesContext'
import { ProductCard } from '../components/ProductCard'
import { Loading } from '../components/Loading'
import { ErrorMessage } from '../components/ErrorMessage'

export function Home() {
  const { featuredProducts, loading, error, refetch } = useProducts()
  const { isFavorite, toggleFavorite } = useFavorites()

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

      <section className="card section-card">
        <div className="section-header">
          <h2>Produk Unggulan</h2>
          <p className="section-intro">
            Cuplikan produk yang dimuat langsung dari DummyJSON Public API melalui custom hook.
          </p>
        </div>

        {loading && <Loading message="Memuat produk unggulan..." />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && (
          <>
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
            <div style={{ marginTop: '22px' }}>
              <Link to="/produk" className="button button-secondary">
                Lihat Semua Produk &rarr;
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  )
}