export function About() {
  return (
    <div>
      <section className="card section-card">
        <div className="section-header">
          <span className="eyebrow">Profil & Dokumentasi Proyek</span>
          <h2>Tentang Alden Store Katalog</h2>
          <p className="section-intro">
            Aplikasi web katalog produk interaktif ini dibuat untuk memenuhi tugas mata kuliah{' '}
            <strong>Pengembangan Aplikasi Web (Pertemuan 8)</strong> pada Program Studi S1 Teknik
            Informatika, UIN Sunan Gunung Djati Bandung.
          </p>
        </div>

        <div className="info-grid">
          <div className="info-box">
            <p className="info-label">Pengembang</p>
            <h3>Alden Shalih Falah</h3>
            <p>NIM: 1247050050 • Kelas A</p>
          </div>

          <div className="info-box">
            <p className="info-label">Institusi</p>
            <h3>UIN Sunan Gunung Djati Bandung</h3>
            <p>Jurusan Teknik Informatika</p>
          </div>

          <div className="info-box">
            <p className="info-label">Source Code</p>
            <h3>GitHub Repository</h3>
            <p>
              <a
                href="https://github.com/aldenfalah26-dotcom/react-router-paw-alden"
                target="_blank"
                rel="noreferrer"
              >
                github.com/aldenfalah26-dotcom/react-router-paw-alden
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="card section-card">
        <div className="section-header">
          <h2>Penjelasan Teknis Arsitektur Aplikasi</h2>
          <p className="section-intro">
            Ringkasan penerapan React Router, State Management, Data Fetching, Custom Hooks, dan
            Separation of Concerns pada kode aplikasi ini.
          </p>
        </div>

        <div className="info-box" style={{ marginBottom: '18px' }}>
          <p className="info-label">1. Routing & Navigasi (React Router)</p>
          <p>
            Aplikasi menerapkan client-side routing menggunakan <code>BrowserRouter</code> dengan{' '}
            <code>basename=&quot;/pertemuan-8/&quot;</code>. Seluruh halaman dibungkus dalam satu{' '}
            <strong>Nested Route</strong> (<code>Layout.tsx</code> berisi <code>Navbar</code>,{' '}
            <code>Outlet</code>, dan <code>Footer</code>) agar navigasi berpindah tanpa reload
            halaman penuh. Tersedia 6 rute: <code>/</code> (Beranda), <code>/produk</code>{' '}
            (Katalog), <code>/produk/:id</code> (<strong>Dynamic Route</strong> detail produk),{' '}
            <code>/favorit</code> (Favorit & Catatan), <code>/tentang</code> (Dokumentasi), dan{' '}
            <code>*</code> (Halaman 404).
          </p>
        </div>

        <div style={{ marginBottom: '22px' }}>
          <h3>2. Pemetaan 5 Jenis State Management</h3>
          <div className="tech-table-wrap">
            <table className="tech-table">
              <thead>
                <tr>
                  <th>Jenis State</th>
                  <th>Kegunaan di Aplikasi</th>
                  <th>Lokasi File</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Local State</strong>
                  </td>
                  <td>
                    Membuka/menutup menu navigasi mobile (<code>menuOpen</code>) dan toggle info
                    pengiriman/garansi (<code>showExtraInfo</code>).
                  </td>
                  <td>
                    <code>src/components/Navbar.tsx</code>,{' '}
                    <code>src/pages/ProductDetail.tsx</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Global State</strong>
                  </td>
                  <td>
                    Berbagi daftar produk favorit dan catatan pribadi antarkomponen melalui{' '}
                    <code>FavoritesContext</code> yang tersinkron dengan <code>localStorage</code>.
                  </td>
                  <td>
                    <code>src/context/FavoritesContext.tsx</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Server State</strong>
                  </td>
                  <td>
                    Menyimpan data produk dari DummyJSON API beserta status <code>loading</code>,{' '}
                    <code>error</code>, dan fungsi <code>refetch</code>.
                  </td>
                  <td>
                    <code>src/hooks/useFetch.ts</code>, <code>src/hooks/useProducts.ts</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>URL State</strong>
                  </td>
                  <td>
                    Menyimpan kata kunci pencarian (<code>q</code>), filter kategori (
                    <code>kategori</code>), urutan (<code>urut</code>), dan halaman (
                    <code>halaman</code>) via <code>useSearchParams</code>.
                  </td>
                  <td>
                    <code>src/hooks/useProducts.ts</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Form State</strong>
                  </td>
                  <td>
                    Mengelola input controlled component dan validasi panjang karakter (10–200
                    karakter) pada formulir catatan produk.
                  </td>
                  <td>
                    <code>src/components/NoteForm.tsx</code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-box">
            <p className="info-label">3. Alur Data Fetching API</p>
            <h3>Service &rarr; Hook &rarr; Halaman</h3>
            <p>
              Pemanggilan <code>fetch</code> ke DummyJSON dipisahkan sepenuhnya ke{' '}
              <code>src/services/productService.ts</code>. Komponen halaman tidak memanggil{' '}
              <code>fetch</code> secara langsung, melainkan mengambil data melalui custom hook{' '}
              <code>useFetch&lt;T&gt;</code> dan <code>useProducts</code> yang menangani{' '}
              <code>AbortController</code>, status loading, error jaringan, dan empty state.
            </p>
          </div>

          <div className="info-box">
            <p className="info-label">4. Custom Hooks</p>
            <h3>useFetch&lt;T&gt; &amp; useProducts</h3>
            <p>
              <code>useFetch&lt;T&gt;</code> adalah hook generic untuk mengambil data asinkron
              dengan aman saat komponen unmount. <code>useProducts</code> membungkus pengambilan
              katalog dan mengolah pencarian, filter kategori, sorting, serta pagination dari URL
              state.
            </p>
          </div>

          <div className="info-box">
            <p className="info-label">5. Struktur Folder (Separation of Concerns)</p>
            <h3>Modular &amp; Terstruktur</h3>
            <p>
              Kode dipisah ke folder <code>components/</code> (10+ komponen reusable),{' '}
              <code>pages/</code> (6 halaman rute), <code>hooks/</code>, <code>services/</code>,{' '}
              <code>context/</code>, dan <code>types/</code> (interface TypeScript).
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}