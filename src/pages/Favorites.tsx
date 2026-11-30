import { Link, useNavigate } from 'react-router'
import { useFavorites } from '../context/FavoritesContext'
import { ProductCard } from '../components/ProductCard'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'

export function Favorites() {
  const { favorites, notes, isFavorite, toggleFavorite, deleteNote } = useFavorites()
  const navigate = useNavigate()

  return (
    <div>
      <section className="card section-card">
        <div className="section-header">
          <h2>Produk Favorit ({favorites.length})</h2>
          <p className="section-intro">
            Produk yang kamu tandai sebagai favorit disimpan di global state (Context API) dan
            otomatis bertahan di localStorage browser.
          </p>
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            title="Belum Ada Produk Favorit"
            description="Klik tombol '+ Favorit' pada produk di katalog untuk menyimpannya di daftar ini."
            actionLabel="Jelajahi Katalog"
            onAction={() => navigate('/produk')}
          />
        ) : (
          <div className="product-grid">
            {favorites.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={isFavorite(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

      <section className="card section-card">
        <div className="section-header">
          <h2>Catatan Produk Saya ({notes.length})</h2>
          <p className="section-intro">
            Kumpulan catatan pribadi yang kamu tulis dari halaman detail produk.
          </p>
        </div>

        {notes.length === 0 ? (
          <EmptyState
            title="Belum Ada Catatan"
            description="Buka salah satu halaman detail produk untuk menambahkan catatan dengan validasi input."
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {notes.map((note) => (
              <article key={note.id} className="note-item">
                <div>
                  <Link
                    to={`/produk/${note.productId}`}
                    style={{ fontWeight: 800, color: 'var(--primary)', textDecoration: 'none' }}
                  >
                    {note.productTitle} &rarr;
                  </Link>
                  <p style={{ marginTop: '4px' }}>{note.content}</p>
                  <small style={{ color: 'var(--muted)' }}>Dibuat: {note.createdAt}</small>
                </div>

                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => deleteNote(note.id)}
                >
                  Hapus
                </Button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}