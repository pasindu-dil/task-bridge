import { useState } from 'react'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import { inputClass, textareaClass } from '@/components/ui/styles'

/** Complaint or payment dispute about a job (stored in `reviews` with a type flag). */
export default function DisputeDialog({ open, onClose, jobRef, onSubmit }) {
  const [type, setType] = useState('complaint')

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Report a problem"
      description={`About job ${jobRef}. Our support team responds within 24 hours.`}
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="dispute-form" variant="danger">Submit report</Button>
        </>
      )}
    >
      <form id="dispute-form" className="grid gap-4" onSubmit={(e) => { e.preventDefault(); onSubmit(type) }}>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['complaint', 'Complaint', 'Service quality, behaviour, lateness'],
            ['dispute', 'Payment dispute', 'Incorrect charge or refund request'],
          ].map(([value, label, note]) => (
            <label key={value} className={`cursor-pointer rounded-xl border p-3 transition ${type === value ? 'border-danger-500 bg-danger-50' : 'border-line hover:border-danger-500/40'}`}>
              <input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} className="sr-only" />
              <span className="block text-sm font-bold text-ink">{label}</span>
              <span className="text-[11px] text-subtle">{note}</span>
            </label>
          ))}
        </div>
        <Field label="Subject" required><input required className={inputClass} placeholder="Short summary of the problem" /></Field>
        {type === 'dispute' && <Field label="Amount in dispute (Rs.)"><input type="number" min="0" className={inputClass} /></Field>}
        <Field label="What happened?" required><textarea required className={textareaClass} /></Field>
        <Field label="Photos or documents" hint="Optional, up to 5 files.">
          <input type="file" multiple accept=".pdf,image/*" className="text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface-sunken file:px-3 file:py-2 file:text-xs file:font-bold file:text-ink" />
        </Field>
      </form>
    </Dialog>
  )
}
