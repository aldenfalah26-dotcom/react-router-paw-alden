import { useState, type FormEvent } from 'react'
import { Button } from './Button'

interface NoteFormProps {
  productId: number
  productTitle: string
  onAddNote: (productId: number, productTitle: string, content: string) => void
}

const MIN_CHARS = 10
const MAX_CHARS = 200

export function NoteForm({ productId, productTitle, onAddNote }: NoteFormProps) {
  // Form state (Controlled Component)
  const [content, setContent] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [successMessage, setSuccessMessage] = useState<string>('')

  const validate = (text: string): string => {
    const trimmed = text.trim()
    if (trimmed.length === 0) {
      return 'Catatan wajib diisi dan tidak boleh hanya berisi spasi.'
    }
    if (trimmed.length < MIN_CHARS) {
      return `Catatan minimal ${MIN_CHARS} karakter (saat ini ${trimmed.length} karakter).`
    }
    if (trimmed.length > MAX_CHARS) {
      return `Catatan maksimal ${MAX_CHARS} karakter (saat ini ${trimmed.length} karakter).`
    }
    return ''
  }

  const handleChange = (value: string) => {
    setContent(value)
    setSuccessMessage('')
    // Jika sebelumnya ada pesan error, perbarui validasi secara langsung saat user mengetik
    if (error) {
      setError(validate(value))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationError = validate(content)
    if (validationError) {
      setError(validationError)
      setSuccessMessage('')
      return
    }

    onAddNote(productId, productTitle, content)
    setContent('')
    setError('')
    setSuccessMessage('Catatan berhasil disimpan ke penyimpanan lokal!')
  }

  const currentLength = content.trim().length

  return (
    <form onSubmit={handleSubmit} className="info-box" noValidate>
      <h3 style={{ marginBottom: '10px' }}>Tambah Catatan untuk Produk Ini</h3>

      <div className="form-field">
        <label htmlFor="product-note-input">Catatan Pribadi (10 – 200 karakter)</label>
        <textarea
          id="product-note-input"
          rows={3}
          className={`text-input ${error ? 'input-invalid' : ''}`}
          placeholder="Contoh: Cocok untuk hadiah ulang tahun, cek promo akhir bulan..."
          value={content}
          onChange={(e) => handleChange(e.target.value)}
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {successMessage && (
          <p style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 700 }}>
            {successMessage}
          </p>
        )}
      </div>

      <div className="form-footer-row">
        <span className="char-counter">
          {currentLength} / {MAX_CHARS} karakter
        </span>
        <Button type="submit" size="sm">
          Simpan Catatan
        </Button>
      </div>
    </form>
  )
}