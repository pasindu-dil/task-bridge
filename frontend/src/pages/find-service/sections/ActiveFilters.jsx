import Icon from '@/components/ui/Icon'
import { AVAILABILITY_OPTIONS, RATING_OPTIONS } from '@/features/services/lib/filterServices'
import { formatPrice } from '@/lib/format'

const labelOf = (options, value) => options.find((o) => o.value === value)?.label ?? value

/** Turn the current filters into removable chips. Each chip lists the URL keys it clears. */
function buildChips(filters, categoryBySlug) {
  const chips = []
  if (filters.q) chips.push({ label: `“${filters.q}”`, clear: ['q'] })
  if (filters.location) chips.push({ label: `Near ${filters.location}`, clear: ['location'] })
  if (filters.category) chips.push({ label: categoryBySlug[filters.category]?.name ?? filters.category, clear: ['category'] })
  if (filters.district) chips.push({ label: `${filters.district} district`, clear: ['district'] })
  if (filters.minPrice || filters.maxPrice) {
    const min = filters.minPrice ? formatPrice(Number(filters.minPrice)) : 'Any'
    const max = filters.maxPrice ? formatPrice(Number(filters.maxPrice)) : 'Any'
    chips.push({ label: `${min} – ${max}`, clear: ['minPrice', 'maxPrice'] })
  }
  if (filters.rating) chips.push({ label: labelOf(RATING_OPTIONS, filters.rating), clear: ['rating'] })
  if (filters.availability) chips.push({ label: labelOf(AVAILABILITY_OPTIONS, filters.availability), clear: ['availability'] })
  if (filters.verified) chips.push({ label: 'Verified only', clear: ['verified'] })
  return chips
}

export default function ActiveFilters({ filters, categoryBySlug, onChange, onClear }) {
  const chips = buildChips(filters, categoryBySlug)
  if (!chips.length) return null

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.clear.join()}
          type="button"
          onClick={() => onChange(Object.fromEntries(chip.clear.map((key) => [key, ''])))}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-50 py-1.5 pr-2 pl-3 text-xs font-bold text-brand-600 hover:bg-brand-100"
          aria-label={`Remove filter ${chip.label}`}
        >
          {chip.label} <Icon name="close" size={12} />
        </button>
      ))}
      <button type="button" onClick={onClear} className="cursor-pointer px-2 text-xs font-bold text-muted hover:text-ink">
        Clear all
      </button>
    </div>
  )
}
