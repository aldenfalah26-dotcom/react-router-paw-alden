import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { useFavorites } from '../context/FavoritesContext'
import { getProductById } from '../services/productService'
import type { Product } from '../types/product'
import { Loading } from '../components/Loading'
import { ErrorMessage } from '../components/ErrorMessage'
import { Button } from '../components/Button'
import { NoteForm } from '../components/NoteForm'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  // Local state: mengatur tampil/sembunyikan informasi garansi & pengiriman
  const [showExtraInfo, setShowExtraInfo] = useState<boolean>(false)

  const { isFavorite, toggleFavorite, notes, addNote, deleteNote } = useFavorites()

  const {
    data: product,
    loading,
    error,
    refetch,
  } = useFetch<Product>(
    (signal) => {
      if (!id) {
        return Promise.reject(new Error('ID produk tidak valid pada URL.'))
      }
      return getProductById(id, signal)
    },
    [id]
  )

  const productNotes = product
    ? notes.filter((note) => note.productId === product.id)
    : []

  return (
    <section className="card section-card">
      <div style={{ marginBottom: '20px' }}>
        <Link to="/produk" className="button button-outline button-sm">
          &larr; Kembali ke Katalog
        </Link>
      </div>

      {loading && <Loading message={`Memuat detail produk #${id}...`} />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && product && (
        <>
          <div className="detail-grid">
            <div className="detail-image-box">
              <img src={product.images[0] || product.thumbnail} alt={product.title} />
            </div>

            <div>
              <span className="product-category">{product.category}</span>
              <h2 style={{ marginTop: '10px' }}>{product.title}</h2>
              <p className="product-price" style={{ fontSize: '1.5rem', margin: '8px 0' }}>
                ${product.price.toFixed(2)}{' '}
                <span style={{ fontSize: '0.9rem', color: 'var(--success)' }}>
                  (Diskon {product.discountPercentage}%)
                </span>
              </p>
              <p className="product-rating" style={{ marginBottom: '14px' }}>
                Merek: <strong>{product.brand || 'Umum'}</strong> • Rating:{' '}
                <strong>{product.rating} / 5</strong> • Stok: <strong>{product.stock}</strong> (
                {product.availabilityStatus})
              </p>

              <p className="hero-description" style={{ marginBottom: '16px' }}>
                {product.description}
              </p>

              <div className="hero-actions" style={{ marginBottom: '18px' }}>
                <Button
                  type="button"
                  variant={isFavorite(product.id) ? 'danger' : 'primary'}
                  onClick={() => toggleFavorite(product)}
                >
                  {isFavorite(product.id) ? 'Hapus dari Favorit' : '+ Tambah ke Favorit'}
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowExtraInfo((prev) => !prev)}
                >
                  {showExtraInfo
                    ? 'Sembunyikan Info Tambahan'
                    : 'Info Pengiriman & Garansi'}
                </Button>
              </div>

              {showExtraInfo && (
                <div className="info-box" style={{ marginBottom: '18px' }}>
                  <p>
                    <strong>SKU:</strong> {product.sku}
                  </p>
                  <p>
                    <strong>Garansi:</strong> {product.warrantyInformation}
                  </p>
                  <p>
                    <strong>Pengiriman:</strong> {product.shippingInformation}
                  </p>
                </div>
              )}

              <NoteForm
                productId={product.id}
                productTitle={product.title}
                onAddNote={addNote}
              />
            </div>
          </div>

          {productNotes.length > 0 && (
            <div style={{ marginTop: '28px' }}>
              <h3>Catatan Tersimpan untuk Produk Ini ({productNotes.length})</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                {productNotes.map((note) => (
                  <div key={note.id} className="note-item">
                    <div>
                      <p>{note.content}</p>
                      <small style={{ color: 'var(--muted)' }}>Disimpan: {note.createdAt}</small>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => deleteNote(note.id)}
                    >
                      Hapus
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}