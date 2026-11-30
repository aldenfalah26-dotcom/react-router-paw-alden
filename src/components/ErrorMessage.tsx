import { Button } from './Button'

interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="state-box error-box" role="alert">
      <h3>Terjadi Kesalahan</h3>
      <p>{message}</p>
      {onRetry && (
        <Button type="button" variant="danger" size="sm" onClick={onRetry}>
          Coba Lagi
        </Button>
      )}
    </div>
  )
}