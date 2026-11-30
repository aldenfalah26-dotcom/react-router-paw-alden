import { Link, useParams } from 'react-router'

export function ProductDetail() {
  // useParams mengambil nilai parameter :id dari URL (misal /produk/1 -> id = "1")
  const { id } = useParams<{ id: string }>()

  return (
    <section className="card section-card">
      <div className="section-header">
        <span className="eyebrow">Dynamic Route • /produk/:id</span>
        <h2>Detail Produk #{id}</h2>
        <p className="section-intro">
          Parameter ID dari URL berhasil terbaca: <strong>{id}</strong>. Data lengkap produk dari
          API dan formulir catatan akan dipasang pada fase berikutnya.
        </p>
      </div>

      <Link to="/produk" className="button button-outline">
        &larr; Kembali ke Katalog
      </Link>
    </section>
  )
}