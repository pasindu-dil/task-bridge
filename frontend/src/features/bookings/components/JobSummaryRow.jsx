import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'
import StatusBadge from '@/components/ui/StatusBadge'
import { categories } from '@/features/services/data/mockServices'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))

/** Compact clickable row for a booking: icon, title, who, when, status, price. */
export default function JobSummaryRow({ job, to, subtitle }) {
  const category = categoryBySlug[job.category]
  return (
    <Link to={to} className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-surface-muted">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl text-lg text-ink/50" style={{ background: category?.color }} aria-hidden="true">{category?.icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-ink">{job.service ?? job.title}</span>
        <span className="block truncate text-xs text-subtle">{subtitle}</span>
      </span>
      <span className="hidden text-right sm:block">
        <span className="block text-xs font-bold text-ink">{formatShortDate(job.date)}</span>
        <span className="block text-[11px] text-subtle">{formatTime(job.start ?? job.time)}</span>
      </span>
      <span className="hidden w-28 justify-end md:flex"><StatusBadge status={job.status} /></span>
      <span className="hidden w-24 text-right text-sm font-bold text-ink lg:block">{formatPrice(job.price ?? job.budget)}</span>
      <Icon name="chevronRight" size={16} />
    </Link>
  )
}
