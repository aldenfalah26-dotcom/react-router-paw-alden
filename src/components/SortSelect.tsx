import type { SortOption } from '../types/product'

interface SortSelectProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="form-field">
      <label htmlFor="sort-product">Urutkan</label>
      <select
        id="sort-product"
        className="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <option value="default">Default (ID Produk)</option>
        <option value="harga-asc">Harga: Termurah ke Termahal</option>
        <option value="harga-desc">Harga: Termahal ke Termurah</option>
        <option value="nama-asc">Nama: A - Z</option>
        <option value="rating-desc">Rating: Tertinggi</option>
      </select>
    </div>
  )
}