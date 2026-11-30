import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { getProductById } from '../services/productService'
import type { Product } from '../types/product'
import { Loading } from '../components/Loading'
import { ErrorMessage } from '../components/ErrorMessage'
import { Button } from '../components/Button'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  // Local state: mengatur tampil/sembunyikan informasi garansi & pengiriman
  const [showExtraInfo, setShowExtraInfo] = useState<boolean>(false)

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

            <div className="hero-actions" style={{ marginBottom: '16px' }}>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowExtraInfo((prev) => !prev)}
              >
                {showExtraInfo ? 'Sembunyikan Info Tambahan' : 'Tampilkan Info Pengiriman & Garansi'}
              </Button>
            </div>

            {showExtraInfo && (
              <div className="info-box" style={{ marginBottom: '16px' }}>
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
          </div>
        </div>
      )}
    </section>
  )
}