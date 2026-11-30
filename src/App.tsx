import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ProductList } from './pages/ProductList'
import { ProductDetail } from './pages/ProductDetail'
import { Favorites } from './pages/Favorites'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    // basename mengikuti base '/pertemuan-8/' dari vite.config.ts
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {/* Nested Route: semua halaman di bawah ini dibungkus oleh Layout (Navbar + Footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/produk" element={<ProductList />} />
          {/* Dynamic Route: :id bisa berisi angka produk apa saja */}
          <Route path="/produk/:id" element={<ProductDetail />} />
          <Route path="/favorit" element={<Favorites />} />
          <Route path="/tentang" element={<About />} />
          {/* Wildcard route: menangkap semua URL yang tidak cocok */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App