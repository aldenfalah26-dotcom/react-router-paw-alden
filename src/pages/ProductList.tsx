import { useProducts } from '../hooks/useProducts'
import { useFavorites } from '../context/FavoritesContext'
import { SearchBar } from '../components/SearchBar'
import { CategoryFilter } from '../components/CategoryFilter'
import { SortSelect } from '../components/SortSelect'
import { ProductCard } from '../components/ProductCard'
import { Pagination } from '../components/Pagination'
import { Loading } from '../components/Loading'
import { ErrorMessage } from '../components/ErrorMessage'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'

export function ProductList() {
  const {
    products,
    categories,
    totalItems,
    totalPages,
    currentPage,
    query,
    selectedCategory,
    sortBy,
    loading,
    error,
    refetch,
    setQuery,
    setCategory,
    setSortBy,
    setPage,
    resetFilters,
  } = useProducts()

  const { isFavorite, toggleFavorite } = useFavorites()

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'all' || sortBy !== 'default'

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Katalog Produk</h2>
        <p className="section-intro">
          Cari produk, saring berdasarkan kategori, urutkan harga/rating, dan telusuri halaman.
          Semua pengaturan tersimpan otomatis di parameter URL.
        </p>
      </div>

      <div className="filter-toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onChange={setCategory}
        />
        <SortSelect value={sortBy} onChange={setSortBy} />
      </div>

      {loading && <Loading message="Mengambil katalog produk dari server..." />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          <div className="catalog-meta">
            <span>
              Menampilkan <strong>{products.length}</strong> dari <strong>{totalItems}</strong>{' '}
              produk cocok
            </span>
            {hasActiveFilters && (
              <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
                Reset Filter
              </Button>
            )}
          </div>

          {products.length === 0 ? (
            <EmptyState
              title="Produk Tidak Ditemukan"
              description="Tidak ada produk yang cocok dengan kata kunci atau kategori yang dipilih."
              actionLabel="Reset Pencarian & Filter"
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={isFavorite(product.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </>
      )}
    </section>
  )
}