import { useSearchParams } from 'react-router'

export const FILTER_KEYS = ['q', 'location', 'category', 'district', 'minPrice', 'maxPrice', 'rating', 'availability', 'verified', 'sort']

/**
 * Filters for the Find a Service page, stored in the URL query string so
 * results are shareable and the home page can link in (e.g. /services?category=plumbing).
 */
export default function useServiceFilters() {
  const [params, setParams] = useSearchParams()

  const filters = Object.fromEntries(FILTER_KEYS.map((key) => [key, params.get(key) ?? '']))

  const setFilters = (updates) => {
    setParams((current) => {
      const next = new URLSearchParams(current)
      Object.entries(updates).forEach(([key, value]) => {
        if (value === '' || value === null || value === undefined || value === false) next.delete(key)
        else next.set(key, String(value))
      })
      return next
    }, { replace: true })
  }

  const clearFilters = () => setParams({}, { replace: true })

  return { filters, setFilters, clearFilters }
}
