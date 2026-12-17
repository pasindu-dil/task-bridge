import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'

const chipBase = 'shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition'
const chipIdle = 'border-line bg-surface text-muted hover:border-brand-400 hover:text-ink'
const chipActive = 'border-brand-500 bg-brand-500 text-white shadow-brand'

/** Page title, keyword + location search and category chips. */
export default function SearchHeader({ filters, categories, onSearch, onCategory }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSearch({ q: data.get('q').trim(), location: data.get('location').trim() })
  }

  return (
    <section className="border-b border-line bg-surface-muted">
      <div className="mx-auto max-w-[1240px] px-5 pt-8 pb-6 sm:px-7 sm:pt-10">
        <nav aria-label="Breadcrumb" className="text-xs text-faint">
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-muted" aria-current="page">Find a service</span>
        </nav>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Find a service</h1>
        <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
          Compare verified organizations by price, rating and availability, then book in a few clicks.
        </p>

        {/* key resets the uncontrolled inputs when the URL changes (e.g. "Clear all") */}
        <form
          key={`${filters.q}|${filters.location}`}
          onSubmit={handleSubmit}
          role="search"
          className="mt-6 grid gap-2 rounded-xl border border-line-strong bg-surface p-2 shadow-panel sm:grid-cols-[1.4fr_1fr_auto]"
        >
          <label className="flex items-center gap-3 rounded-lg px-3 py-2 focus-within:bg-surface-muted">
            <span className="text-placeholder"><Icon name="search" /></span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[11px] font-extrabold text-ink">What do you need?</span>
              <input
                name="q"
                defaultValue={filters.q}
                placeholder="Service or organization"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-placeholder"
              />
            </span>
          </label>
          <label className="flex items-center gap-3 rounded-lg border-line px-3 py-2 focus-within:bg-surface-muted sm:border-l">
            <span className="text-placeholder"><Icon name="pin" /></span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[11px] font-extrabold text-ink">Location</span>
              <input
                name="location"
                defaultValue={filters.location}
                placeholder="City or district"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-placeholder"
              />
            </span>
          </label>
          <button
            type="submit"
            className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-extrabold text-white hover:bg-brand-600 sm:h-auto"
          >
            <Icon name="search" size={18} /> Search
          </button>
        </form>

        <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Categories">
          <button
            type="button"
            aria-pressed={!filters.category}
            onClick={() => onCategory('')}
            className={`${chipBase} ${!filters.category ? chipActive : chipIdle}`}
          >
            All services
          </button>
          {categories.map((category) => {
            const active = filters.category === category.slug
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onCategory(active ? '' : category.slug)}
                className={`${chipBase} ${active ? chipActive : chipIdle}`}
              >
                <span className="mr-1.5" aria-hidden="true">{category.icon}</span>{category.name}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
