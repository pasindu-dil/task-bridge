import { useState } from 'react'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import { textareaClass } from '@/components/ui/styles'

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

export default function ReviewDialog({ open, onClose, organization, onSubmit }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const shown = hover || rating

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={`Review ${organization}`}
      description="Your review helps other customers choose the right provider."
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="review-form" disabled={!rating}>Submit review</Button>
        </>
      )}
    >
      <form id="review-form" className="grid gap-5" onSubmit={(e) => { e.preventDefault(); onSubmit(rating) }}>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} onMouseEnter={() => setHover(n)} onClick={() => setRating(n)}
                className={`cursor-pointer transition ${n <= shown ? 'scale-110 text-star' : 'text-line-strong'}`}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>
              </button>
            ))}
          </div>
          <span className="h-5 text-sm font-bold text-ink">{LABELS[shown]}</span>
        </div>
        <Field label="Tell us more (optional)">
          <textarea className={textareaClass} placeholder="Punctuality, quality of work, professionalism…" />
        </Field>
        <p className="flex items-center gap-2 text-[11px] text-faint"><Icon name="eye" size={14} /> Reviews are public and show your first name and last initial.</p>
      </form>
    </Dialog>
  )
}
