// Struktur objek 1 produk sesuai JSON dari https://dummyjson.com/products/1
export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand?: string
  sku: string
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  images: string[]
  thumbnail: string
}

// Struktur respons daftar produk dari https://dummyjson.com/products?limit=0
export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

// Pilihan pengurutan katalog (Union Type)
export type SortOption = 'default' | 'harga-asc' | 'harga-desc' | 'nama-asc' | 'rating-desc'

// Struktur catatan pribadi user untuk sebuah produk
export interface ProductNote {
  id: string
  productId: number
  productTitle: string
  content: string
  createdAt: string
}