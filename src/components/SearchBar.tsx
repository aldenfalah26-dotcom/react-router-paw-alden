interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="form-field">
      <label htmlFor="search-product">Cari Produk</label>
      <input
        id="search-product"
        type="search"
        className="text-input"
        placeholder="Ketik nama produk, merek, atau kategori..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}