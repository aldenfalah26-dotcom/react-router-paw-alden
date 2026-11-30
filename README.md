# Alden Store Katalog — Tugas Pertemuan 8 (Pengembangan Aplikasi Web)

Aplikasi web katalog produk interaktif berbasis **React**, **TypeScript**, dan **React Router** yang mengambil data dari **DummyJSON Public API**.

- **Nama:** Alden Shalih Falah
- **NIM:** 1247050050
- **Program Studi:** S1 Teknik Informatika — UIN Sunan Gunung Djati Bandung
- **Aplikasi Online:** https://aldendev.site/pertemuan-8/
- **Repository GitHub:** https://github.com/aldenfalah26-dotcom/react-router-paw-alden

## Fitur Utama

1. **Client-Side Routing (React Router):**
   - Nested route dengan `Layout` (`Navbar`, `Outlet`, `Footer`)
   - Halaman Beranda (`/`), Katalog (`/produk`), Detail Produk (`/produk/:id`), Favorit & Catatan (`/favorit`), Tentang & Penjelasan Teknis (`/tentang`), serta halaman 404 (`*`)
2. **Manajemen Pencarian & Data Katalog (URL State):**
   - Pencarian kata kunci (`?q=`), filter kategori (`?kategori=`), pengurutan harga/nama/rating (`?urut=`), dan pagination (`?halaman=`) tersimpan langsung di URL
3. **Data Fetching & Custom Hooks:**
   - Lapisan akses API terpisah di `src/services/productService.ts`
   - Generic hook `useFetch<T>` (dengan `AbortController`, loading state, error handling, dan retry) serta `useProducts`
4. **Global State (`Context API` + `localStorage`) & Formulir Validasi:**
   - Simpan/hapus produk favorit dan catatan pribadi ke `localStorage`
   - Formulir catatan produk (`NoteForm`) menggunakan controlled component dengan validasi panjang 10–200 karakter

## Struktur Folder

```text
src/
├── components/   # Komponen UI reusable (Layout, Navbar, Footer, ProductCard, NoteForm, dll.)
├── context/      # Global state FavoritesContext + sinkronisasi localStorage
├── hooks/        # Custom hooks (useFetch.ts dan useProducts.ts)
├── pages/        # Halaman rute (Home, ProductList, ProductDetail, Favorites, About, NotFound)
├── services/     # Pemanggilan fetch ke DummyJSON API (productService.ts)
├── types/        # Definisi interface dan union type TypeScript (product.ts)
├── App.tsx       # Konfigurasi BrowserRouter dan daftar Route
├── main.tsx      # Entry point aplikasi React
└── index.css     # Stylesheet responsif serasi aldendev.site