import { Outlet } from 'react-router'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        {/* Outlet adalah tempat halaman anak (Beranda, Katalog, dll.) dirender */}
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}