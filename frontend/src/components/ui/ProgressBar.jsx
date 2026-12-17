const tones = { brand: 'bg-brand-500', info: 'bg-info-500', warning: 'bg-warning-500', danger: 'bg-danger-500' }

export default function ProgressBar({ value, max = 100, tone = 'brand', label }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={`h-full rounded-full ${tones[tone]}`} style={{ width: `${pct}%` }} />
    </div>
  )
}
