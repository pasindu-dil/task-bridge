import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import Icon from '@/components/ui/Icon'
import ServiceDetailsModal from '@/features/services/components/ServiceDetailsModal'
import ServiceFilters from '@/features/services/components/ServiceFilters'
import ServiceResultCard from '@/features/services/components/ServiceResultCard'
import { categories, services } from '@/features/services/data/mockServices'
import useServiceFilters from '@/features/services/hooks/useServiceFilters'
import { filterServices, SORT_OPTIONS } from '@/features/services/lib/filterServices'
import ActiveFilters from './sections/ActiveFilters'
import SearchHeader from './sections/SearchHeader'

const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))

// Sidebar filters only (search, location and category live in the header).
const SIDEBAR_KEYS = ['district', 'minPrice', 'maxPrice', 'rating', 'availability', 'verified']

export default function FindServicePage() {
  const navigate = useNavigate()
  const { filters, setFilters, clearFilters } = useServiceFilters()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  const results = useMemo(() => filterServices(services, filters), [filters])
  const sidebarCount = SIDEBAR_KEYS.filter((key) => filters[key]).length

  // Mobile filter drawer: close on Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!filtersOpen) return
    const onKey = (event) => event.key === 'Escape' && setFiltersOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [filtersOpen])

  return (
    <>
      <SearchHeader
        filters={filters}
        categories={categories}
        onSearch={setFilters}
        onCategory={(category) => setFilters({ category })}
      />

      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-8 sm:px-7 lg:grid-cols-[264px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-6 rounded-2xl border border-line bg-surface p-5">
            <ServiceFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
          </div>
        </aside>

        <section aria-labelledby="results-heading" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-heading" className="text-sm text-muted" aria-live="polite">
              <strong className="text-lg text-ink">{results.length}</strong> {results.length === 1 ? 'service' : 'services'} found
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-bold text-ink lg:hidden"
              >
                <Icon name="sliders" size={16} /> Filters
                {sidebarCount > 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-brand-500 text-[11px] text-white">{sidebarCount}</span>
                )}
              </button>
              <label className="flex items-center gap-2 text-sm text-muted">
                <span className="hidden sm:inline">Sort by</span>
                <select
                  value={filters.sort || 'recommended'}
                  onChange={(e) => setFilters({ sort: e.target.value === 'recommended' ? '' : e.target.value })}
                  className="h-10 cursor-pointer rounded-lg border border-line bg-surface px-3 text-sm font-bold text-ink outline-none focus:border-brand-400"
                >
                  {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
            </div>
          </div>

          <ActiveFilters filters={filters} categoryBySlug={categoryBySlug} onChange={setFilters} onClear={clearFilters} />

          {results.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((service) => (
                <ServiceResultCard
                  key={service.id}
                  service={service}
                  category={categoryBySlug[service.category]}
                  onView={setSelectedService}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-line-strong bg-surface-muted px-6 py-16 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-surface text-brand-500 shadow-panel"><Icon name="search" size={24} /></span>
              <h3 className="mt-5 text-lg font-extrabold text-ink">No services match your filters</h3>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Try a different keyword, widen the price range or clear some filters to see more organizations.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 cursor-pointer rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-brand hover:bg-brand-600"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[min(88vw,360px)] flex-col bg-surface shadow-modal">
            <div className="flex-1 overflow-y-auto p-5">
              <ServiceFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
            </div>
            <div className="border-t border-line p-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="h-12 w-full cursor-pointer rounded-lg bg-brand-500 text-sm font-extrabold text-white hover:bg-brand-600"
              >
                Show {results.length} {results.length === 1 ? 'result' : 'results'}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedService && (
        <ServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequest={(service) => navigate(`/services/${service.id}/book`)}
        />
      )}
    </>
  )
}
