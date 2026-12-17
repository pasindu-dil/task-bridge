import Icon from '@/components/ui/Icon'

export default function SearchInput({ value, onChange, placeholder = 'Search…', className = '' }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-placeholder"><Icon name="search" size={16} /></span>
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-line bg-surface pr-3 pl-9 text-sm text-ink outline-none placeholder:text-placeholder focus:border-brand-400"
      />
    </label>
  )
}
