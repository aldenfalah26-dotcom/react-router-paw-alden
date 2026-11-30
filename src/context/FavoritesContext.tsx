import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Product, ProductNote } from '../types/product'

const FAVORITES_STORAGE_KEY = 'alden_store_favorites_v1'
const NOTES_STORAGE_KEY = 'alden_store_notes_v1'

interface FavoritesContextValue {
  favorites: Product[]
  notes: ProductNote[]
  isFavorite: (productId: number) => boolean
  toggleFavorite: (product: Product) => void
  addNote: (productId: number, productTitle: string, content: string) => void
  deleteNote: (noteId: string) => void
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)

// Membaca data awal dari localStorage secara aman dengan try/catch
function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  // Global state untuk daftar produk favorit
  const [favorites, setFavorites] = useState<Product[]>(() =>
    readFromStorage<Product[]>(FAVORITES_STORAGE_KEY, [])
  )

  // Global state untuk catatan pribadi tiap produk
  const [notes, setNotes] = useState<ProductNote[]>(() =>
    readFromStorage<ProductNote[]>(NOTES_STORAGE_KEY, [])
  )

  // Simpan otomatis ke localStorage setiap kali daftar favorit berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Abaikan jika penyimpanan browser penuh / dibatasi
    }
  }, [favorites])

  // Simpan otomatis ke localStorage setiap kali daftar catatan berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes))
    } catch {
      // Abaikan jika penyimpanan browser penuh / dibatasi
    }
  }, [notes])

  const isFavorite = (productId: number): boolean => {
    return favorites.some((item) => item.id === productId)
  }

  const toggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
      return [product, ...prev]
    })
  }

  const addNote = (productId: number, productTitle: string, content: string) => {
    const newNote: ProductNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId,
      productTitle,
      content: content.trim(),
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    }
    setNotes((prev) => [newNote, ...prev])
  }

  const deleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((item) => item.id !== noteId))
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        notes,
        isFavorite,
        toggleFavorite,
        addNote,
        deleteNote,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

// Helper hook agar komponen lain cukup memanggil useFavorites()
export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites harus digunakan di dalam FavoritesProvider')
  }
  return context
}