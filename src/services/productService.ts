import type { Product, ProductsResponse } from '../types/product'

// Membaca base URL API dari file .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com'

// Mengambil seluruh daftar produk sekali (limit=0) untuk diolah di sisi klien
export async function getAllProducts(signal?: AbortSignal): Promise<ProductsResponse> {
  const response = await fetch(`${API_BASE_URL}/products?limit=0`, { signal })

  // Wajib cek response.ok karena fetch tidak otomatis melempar error pada status 404/500
  if (!response.ok) {
    throw new Error(`Gagal memuat daftar produk (Kode HTTP: ${response.status})`)
  }

  const data: ProductsResponse = await response.json()
  return data
}

// Mengambil detail 1 produk berdasarkan ID dari URL (/produk/:id)
export async function getProductById(id: string, signal?: AbortSignal): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, { signal })

  if (response.status === 404) {
    throw new Error(`Produk dengan ID "${id}" tidak ditemukan.`)
  }

  if (!response.ok) {
    throw new Error(`Gagal memuat detail produk (Kode HTTP: ${response.status})`)
  }

  const data: Product = await response.json()
  return data
}