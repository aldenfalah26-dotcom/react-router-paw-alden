interface LoadingProps {
  message?: string
}

export function Loading({ message = 'Sedang memuat data produk...' }: LoadingProps) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}