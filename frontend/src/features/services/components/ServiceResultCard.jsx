import Icon from '@/components/ui/Icon'
import { formatAvailability, formatPrice } from '@/lib/format'

export default function ServiceResultCard({ service, category, onView }) {
  const availableToday = service.availableInDays === 0

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:shadow-card">
      <div className="relative flex h-28 items-center justify-center" style={{ background: category?.color }}>
        <span className="text-4xl text-ink/40 transition group-hover:scale-110" aria-hidden="true">{category?.icon}</span>
        {service.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-surface px-2.5 py-1 text-[11px] font-extrabold text-ink">{service.tag}</span>
        )}
        {service.verified && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2 py-1 text-[11px] font-extrabold text-brand-600">
            <Icon name="shield" size={13} /> Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-extrabold tracking-wider text-brand-600 uppercase">{category?.name}</span>
        <h3 className="mt-1.5 text-base leading-snug font-bold text-ink">{service.name}</h3>
        <p className="mt-1 text-sm text-subtle">{service.company}</p>

        <dl className="mt-4 mb-5 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-subtle">
          <div className="flex items-center gap-1.5">
            <dt className="text-rating"><Icon name="star" size={14} filled /><span className="sr-only">Rating</span></dt>
            <dd><strong className="text-ink">{service.rating.toFixed(1)}</strong> ({service.reviews})</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt><Icon name="pin" size={14} /><span className="sr-only">Location</span></dt>
            <dd className="truncate">{service.location}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt><Icon name="calendar" size={14} /><span className="sr-only">Next available</span></dt>
            <dd className={availableToday ? 'font-bold text-brand-600' : ''}>{formatAvailability(service.availableInDays)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt><Icon name="clock" size={14} /><span className="sr-only">Typical duration</span></dt>
            <dd>~{service.durationHrs} hrs</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <span className="block text-[11px] text-faint">Starting from</span>
            <strong className="text-lg text-ink">{formatPrice(service.price)}</strong>
          </div>
          <button
            type="button"
            onClick={() => onView(service)}
            className="cursor-pointer rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-bold text-white shadow-brand hover:bg-brand-600"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  )
}
