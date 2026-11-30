interface CategoryFilterProps {
  categories: string[]
  selectedCategory: string
  onChange: (category: string) => void
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="form-field">
      <label htmlFor="filter-category">Filter Kategori</label>
      <select
        id="filter-category"
        className="text-input"
        value={selectedCategory}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">Semua Kategori</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  )
}