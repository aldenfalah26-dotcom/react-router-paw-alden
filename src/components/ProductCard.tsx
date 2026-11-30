import { Link } from 'react-router'
import type { Product } from '../types/product'
import { Button } from './Button'

interface ProductCardProps {
  product: Product
  isFavorite?: boolean
  onToggleFavorite?: (product: Product) => void
}

export function ProductCard({
  product,
  isFavorite = false,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div>
        <div className="product-thumb-wrap">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-thumb"
            loading="lazy"
          />
        </div>

        <div style={{ marginTop: '12px' }}>
          <span className="product-category">{product.category}</span>
          <h3 style={{ marginTop: '8px' }}>{product.title}</h3>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="product-rating">
            Rating: {product.rating} / 5 • Stok: {product.stock}
          </p>
        </div>
      </div>

      <div className="product-actions">
        <Link to={`/produk/${product.id}`} className="button button-sm">
          Lihat Detail
        </Link>

        {onToggleFavorite && (
          <Button
            type="button"
            variant={isFavorite ? 'danger' : 'secondary'}
            size="sm"
            onClick={() => onToggleFavorite(product)}
          >
            {isFavorite ? 'Hapus Favorit' : '+ Favorit'}
          </Button>
        )}
      </div>
    </article>
  )
}