import { useEffect } from 'react'
import Icon from '@/components/ui/Icon'

export default function Toast({ message, onDismiss, duration = 4000 }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration)
    return () => clearTimeout(timer)
  }, [message, onDismiss, duration])

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[110] flex w-[min(92vw,420px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white shadow-modal"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500"><Icon name="check" size={15} /></span>
      <span className="flex-1">{message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss" className="grid size-7 place-items-center rounded-full text-on-navy-muted hover:bg-white/10 hover:text-white">
        <Icon name="close" size={14} />
      </button>
    </div>
  )
}
