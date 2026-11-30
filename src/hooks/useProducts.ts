import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { getAllProducts } from '../services/productService'
import type { Product, ProductsResponse, SortOption } from '../types/product'
import { useFetch } from './useFetch'

const ITEMS_PER_PAGE = 9

export function useProducts() {
  // Server state: mengambil semua produk dari API lewat useFetch<ProductsResponse>
  const { data, loading, error, refetch } = useFetch<ProductsResponse>(
    (signal) => getAllProducts(signal),
    []
  )

  // URL state: membaca dan mengubah query parameter di address bar (?q=...&kategori=...&urut=...&halaman=...)
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''
  const selectedCategory = searchParams.get('kategori') ?? 'all'
  const sortBy = (searchParams.get('urut') as SortOption) || 'default'
  const rawPage = Math.max(1, Number(searchParams.get('halaman')) || 1)

  // Helper mengubah parameter URL; reset halaman ke 1 saat kata kunci/filter/urutan berubah
  const updateParams = (updates: Record<string, string>, resetPage = true) => {
    const nextParams = new URLSearchParams(searchParams)

    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all' || value === 'default' || (key === 'halaman' && value === '1')) {
        nextParams.delete(key)
      } else {
        nextParams.set(key, value)
      }
    })

    if (resetPage) {
      nextParams.delete('halaman')
    }

    setSearchParams(nextParams)
  }

  const setQuery = (value: string) => updateParams({ q: value }, true)
  const setCategory = (value: string) => updateParams({ kategori: value }, true)
  const setSortBy = (value: SortOption) => updateParams({ urut: value }, true)
  const setPage = (page: number) => updateParams({ halaman: String(page) }, false)
  const resetFilters = () => setSearchParams({})

  // Daftar kategori unik diturunkan dari data produk yang sudah diambil
  const categories = useMemo<string[]>(() => {
    const allProducts = data?.products ?? []
    const unique = Array.from(new Set(allProducts.map((item) => item.category)))
    return unique.sort((a, b) => a.localeCompare(b))
  }, [data])

  // Pengolahan Search -> Filter Kategori -> Sorting di sisi klien
  const filteredProducts = useMemo<Product[]>(() => {
    const allProducts = data?.products ?? []
    const keyword = query.trim().toLowerCase()

    const filtered = allProducts.filter((product) => {
      const matchCategory =
        selectedCategory === 'all' || product.category === selectedCategory

      const matchKeyword =
        keyword === '' ||
        product.title.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword) ||
        (product.brand ? product.brand.toLowerCase().includes(keyword) : false)

      return matchCategory && matchKeyword
    })

    const sorted = [...filtered]
    if (sortBy === 'harga-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'harga-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'nama-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating - a.rating)
    }

    return sorted
  }, [data, query, selectedCategory, sortBy])

  // Perhitungan Pagination
  const totalItems = filteredProducts.length
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE))
  const currentPage = Math.min(rawPage, totalPages)

  const paginatedProducts = useMemo<Product[]>(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  return {
    products: paginatedProducts,
    featuredProducts: (data?.products ?? []).slice(0, 3),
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
  }
}