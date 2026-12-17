import { useEffect } from 'react'
import Icon from '@/components/ui/Icon'

/** Centered modal dialog. Renders nothing when `open` is false. */
export default function Dialog({ open, onClose, title, description, footer, size = 'md', children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const width = size === 'lg' ? 'max-w-2xl' : size === 'sm' ? 'max-w-sm' : 'max-w-lg'

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-ink/45 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="dialog-title" className={`relative w-full ${width} rounded-2xl bg-surface shadow-modal`}>
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 id="dialog-title" className="text-lg font-extrabold text-ink">{title}</h2>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-surface-sunken text-muted hover:text-ink">
            <Icon name="close" size={16} />
          </button>
        </header>
        <div className="px-6 py-5">{children}</div>
        {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer>}
      </section>
    </div>
  )
}
