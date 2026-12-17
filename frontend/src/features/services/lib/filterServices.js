export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'soonest', label: 'Soonest available' },
]

export const RATING_OPTIONS = [
  { value: '', label: 'Any rating' },
  { value: '4.5', label: '4.5 & up' },
  { value: '4', label: '4.0 & up' },
]

export const AVAILABILITY_OPTIONS = [
  { value: '', label: 'Any time' },
  { value: 'today', label: 'Available today' },
  { value: 'week', label: 'Within 7 days' },
]

// Rating weighted by review volume, nudged up for verified providers.
const recommendScore = (s) => s.rating * Math.log10(s.reviews + 10) + (s.verified ? 0.5 : 0)

const sorters = {
  recommended: (a, b) => recommendScore(b) - recommendScore(a),
  rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  soonest: (a, b) => a.availableInDays - b.availableInDays,
}

const matchesText = (service, text) => {
  if (!text) return true
  const needle = text.trim().toLowerCase()
  return [service.name, service.company, service.category].some((v) => v.toLowerCase().includes(needle))
}

const matchesLocation = (service, location) => {
  if (!location) return true
  const needle = location.trim().toLowerCase()
  return service.location.toLowerCase().includes(needle) || service.district.toLowerCase().includes(needle)
}

/**
 * Filter and sort services. `filters` values are strings as they come from the URL.
 */
export function filterServices(services, filters) {
  const { q, location, category, district, minPrice, maxPrice, rating, availability, verified, sort } = filters
  const min = minPrice ? Number(minPrice) : null
  const max = maxPrice ? Number(maxPrice) : null

  return services
    .filter((s) => matchesText(s, q))
    .filter((s) => matchesLocation(s, location))
    .filter((s) => !category || s.category === category)
    .filter((s) => !district || s.district === district)
    .filter((s) => min === null || s.price >= min)
    .filter((s) => max === null || s.price <= max)
    .filter((s) => !rating || s.rating >= Number(rating))
    .filter((s) => availability !== 'today' || s.availableInDays === 0)
    .filter((s) => availability !== 'week' || s.availableInDays <= 7)
    .filter((s) => !verified || s.verified)
    .sort(sorters[sort] ?? sorters.recommended)
}
