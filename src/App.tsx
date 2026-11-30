import { BrowserRouter, Route, Routes } from 'react-router'
import { FavoritesProvider } from './context/FavoritesContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ProductList } from './pages/ProductList'
import { ProductDetail } from './pages/ProductDetail'
import { Favorites } from './pages/Favorites'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/produk" element={<ProductList />} />
            <Route path="/produk/:id" element={<ProductDetail />} />
            <Route path="/favorit" element={<Favorites />} />
            <Route path="/tentang" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  )
}

export default App