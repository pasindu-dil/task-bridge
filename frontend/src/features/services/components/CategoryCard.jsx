import Icon from '@/components/ui/Icon'

export default function CategoryCard({ category, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className={`grid min-h-[108px] cursor-pointer grid-cols-[42px_1fr] items-center gap-2.5 rounded-xl border bg-surface p-4 text-left text-ink transition duration-200 hover:-translate-y-[3px] hover:border-brand-400 hover:shadow-card sm:min-h-[118px] sm:grid-cols-[46px_1fr_18px] ${selected ? '-translate-y-[3px] border-brand-400 shadow-card' : 'border-line'}`}
    >
      <span className="grid size-[42px] place-items-center rounded-[10px] text-xl text-ink/60 sm:size-[46px]" style={{ background: category.color }} aria-hidden="true">
        {category.icon}
      </span>
      <span className="flex flex-col">
        <strong className="text-[13px]">{category.name}</strong>
        <small className="mt-[5px] text-[10px] text-faint">{category.count}</small>
      </span>
      <span className="text-placeholder max-sm:hidden"><Icon name="arrow" size={18} /></span>
    </button>
  )
}
