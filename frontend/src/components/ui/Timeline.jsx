import Icon from '@/components/ui/Icon'

/** Vertical progress timeline. items: [{ key, title, description?, time?, state: 'done'|'current'|'upcoming' }] */
export default function Timeline({ items }) {
  return (
    <ol className="relative">
      {items.map((item, index) => (
        <li key={item.key} className="relative flex gap-3 pb-5 last:pb-0">
          {index < items.length - 1 && (
            <span className={`absolute top-7 bottom-0 left-[13px] w-0.5 ${item.state === 'done' ? 'bg-brand-400' : 'bg-line'}`} />
          )}
          <span className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-2 ${
            item.state === 'done' ? 'border-brand-500 bg-brand-500 text-white'
              : item.state === 'current' ? 'border-brand-500 bg-surface text-brand-500'
                : 'border-line-strong bg-surface text-faint'
          }`}>
            {item.state === 'done' ? <Icon name="check" size={14} /> : <span className="size-2 rounded-full bg-current" />}
          </span>
          <div className="pt-0.5">
            <p className={`text-sm font-bold ${item.state === 'upcoming' ? 'text-faint' : 'text-ink'}`}>{item.title}</p>
            {item.description && <p className="text-xs text-subtle">{item.description}</p>}
            {item.time && <p className="mt-0.5 text-[11px] text-faint">{item.time}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
