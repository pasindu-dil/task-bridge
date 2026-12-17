const tones = {
  neutral: 'bg-surface-sunken text-muted',
  brand: 'bg-brand-50 text-brand-600',
  info: 'bg-info-50 text-info-600',
  warning: 'bg-warning-50 text-warning-600',
  danger: 'bg-danger-50 text-danger-600',
  violet: 'bg-violet-50 text-violet-600',
  dark: 'bg-ink text-white',
}

export default function Badge({ tone = 'neutral', dot = false, className = '', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold whitespace-nowrap ${tones[tone]} ${className}`}>
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
