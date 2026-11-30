import { useCallback, useEffect, useState } from 'react'

// Generic <T> membuat struktur hasil hook ini fleksibel untuk tipe data apa pun
interface UseFetchResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[] = []
): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadCount, setReloadCount] = useState<number>(0)

  // Fungsi untuk memicu pengambilan data ulang (dipakai tombol "Coba Lagi")
  const refetch = useCallback(() => {
    setReloadCount((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    const loadData = async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await fetcher(controller.signal)
        if (isMounted) {
          setData(result)
        }
      } catch (err: unknown) {
        // Abaikan error jika request dibatalkan karena komponen unmount / pindah halaman
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Terjadi kesalahan jaringan saat mengambil data.'
          setError(message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void loadData()

    // Cleanup function: dijalankan saat komponen ditutup atau deps berubah
    return () => {
      isMounted = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadCount])

  return { data, loading, error, refetch }
}