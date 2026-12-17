import { districts } from '@/features/services/data/mockServices'
import { AVAILABILITY_OPTIONS, RATING_OPTIONS } from '@/features/services/lib/filterServices'

const inputClass = 'h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink outline-none placeholder:text-placeholder focus:border-brand-400 focus:ring-3 focus:ring-brand-500/10'

function FilterGroup({ title, children }) {
  const id = `filter-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`
  return (
    <div role="group" aria-labelledby={id} className="border-b border-line py-5 first:pt-0 last:border-b-0">
      <h3 id={id} className="mb-3 text-sm font-extrabold text-ink">{title}</h3>
      {children}
    </div>
  )
}

function RadioList({ name, options, value, onChange }) {
  return (
    <div className="grid gap-2.5">
      {options.map((option) => (
        <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-sm text-muted has-checked:font-semibold has-checked:text-ink">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="size-4 accent-brand-500"
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}

/** Sidebar filters (district, price, rating, availability, verified). */
export default function ServiceFilters({ filters, onChange, onClear }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-extrabold text-ink">Filters</h2>
        <button type="button" onClick={onClear} className="cursor-pointer text-xs font-bold text-brand-600 hover:underline">
          Clear all
        </button>
      </div>

      <div>
      <FilterGroup title="District">
        <select
          value={filters.district}
          onChange={(e) => onChange({ district: e.target.value })}
          className={inputClass}
          aria-label="District"
        >
          <option value="">All districts</option>
          {districts.map((district) => <option key={district} value={district}>{district}</option>)}
        </select>
      </FilterGroup>

      <FilterGroup title="Price range (Rs.)">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            step="500"
            inputMode="numeric"
            placeholder="Min"
            aria-label="Minimum price"
            value={filters.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            className={inputClass}
          />
          <input
            type="number"
            min="0"
            step="500"
            inputMode="numeric"
            placeholder="Max"
            aria-label="Maximum price"
            value={filters.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            className={inputClass}
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Rating">
        <RadioList name="rating" options={RATING_OPTIONS} value={filters.rating} onChange={(rating) => onChange({ rating })} />
      </FilterGroup>

      <FilterGroup title="Availability">
        <RadioList
          name="availability"
          options={AVAILABILITY_OPTIONS}
          value={filters.availability}
          onChange={(availability) => onChange({ availability })}
        />
      </FilterGroup>

      <FilterGroup title="Provider">
        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            checked={filters.verified === '1'}
            onChange={(e) => onChange({ verified: e.target.checked ? '1' : '' })}
            className="mt-0.5 size-4 accent-brand-500"
          />
          <span>
            <span className="block font-semibold text-ink">Verified organizations only</span>
            <span className="text-xs">Business documents checked by TaskBridge</span>
          </span>
        </label>
      </FilterGroup>
      </div>
    </div>
  )
}
