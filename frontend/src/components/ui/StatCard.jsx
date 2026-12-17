import Icon from '@/components/ui/Icon'

const iconTones = {
  brand: 'bg-brand-50 text-brand-600',
  info: 'bg-info-50 text-info-600',
  warning: 'bg-warning-50 text-warning-600',
  danger: 'bg-danger-50 text-danger-600',
  violet: 'bg-violet-50 text-violet-600',
}

/** KPI tile: label, big value, optional trend/hint line and icon. */
export default function StatCard({ label, value, hint, trend, icon, tone = 'brand' }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-bold text-subtle">{label}</span>
        {icon && <span className={`grid size-9 place-items-center rounded-lg ${iconTones[tone]}`}><Icon name={icon} size={18} /></span>}
      </div>
      <strong className="mt-2 block text-2xl font-extrabold tracking-tight text-ink">{value}</strong>
      {(hint || trend) && (
        <p className="mt-1 text-xs text-subtle">
          {trend && <span className={trend.startsWith('-') ? 'font-bold text-danger-600' : 'font-bold text-brand-600'}>{trend} </span>}
          {hint}
        </p>
      )}
    </div>
  )
}
