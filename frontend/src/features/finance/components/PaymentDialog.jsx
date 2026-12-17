import { useState } from 'react'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import { inputClass } from '@/components/ui/styles'
import { formatPrice } from '@/lib/format'

const METHODS = [
  { value: 'card', label: 'Card', icon: 'wallet', note: 'Visa / Mastercard' },
  { value: 'bank_transfer', label: 'Bank transfer', icon: 'building', note: 'Upload the slip' },
  { value: 'cash', label: 'Cash', icon: 'receipt', note: 'Pay the team on site' },
]

/** Simulated (offline) payment for an invoice — see `payments` table. */
export default function PaymentDialog({ invoice, open, onClose, onPaid }) {
  const [method, setMethod] = useState('card')
  const [processing, setProcessing] = useState(false)

  if (!invoice) return null

  const pay = (event) => {
    event.preventDefault()
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      onPaid(invoice, method)
    }, 900)
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={`Pay ${invoice.number}`}
      description={`${invoice.service} · ${invoice.organization}`}
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="payment-form" disabled={processing}>
            {processing ? 'Processing…' : method === 'card' ? `Pay ${formatPrice(invoice.total)}` : 'Confirm payment'}
          </Button>
        </>
      )}
    >
      <form id="payment-form" onSubmit={pay} className="grid gap-5">
        <dl className="grid gap-2 rounded-xl bg-surface-muted p-4 text-sm">
          <div className="flex justify-between"><dt className="text-subtle">Subtotal</dt><dd className="text-ink">{formatPrice(invoice.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-subtle">VAT</dt><dd className="text-ink">{formatPrice(invoice.tax)}</dd></div>
          <div className="flex justify-between border-t border-line pt-2 text-base"><dt className="font-extrabold text-ink">Total due</dt><dd className="font-extrabold text-ink">{formatPrice(invoice.total)}</dd></div>
        </dl>

        <div role="radiogroup" aria-label="Payment method" className="grid gap-2 sm:grid-cols-3">
          {METHODS.map((m) => (
            <label key={m.value} className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3 transition ${method === m.value ? 'border-brand-500 bg-brand-50' : 'border-line hover:border-brand-400'}`}>
              <input type="radio" name="method" value={m.value} checked={method === m.value} onChange={() => setMethod(m.value)} className="sr-only" />
              <span className={method === m.value ? 'text-brand-600' : 'text-subtle'}><Icon name={m.icon} size={18} /></span>
              <span className="text-sm font-bold text-ink">{m.label}</span>
              <span className="text-[11px] text-subtle">{m.note}</span>
            </label>
          ))}
        </div>

        {method === 'card' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Card number" className="sm:col-span-2"><input required inputMode="numeric" placeholder="4242 4242 4242 4242" className={inputClass} /></Field>
            <Field label="Expiry"><input required placeholder="MM / YY" className={inputClass} /></Field>
            <Field label="CVC"><input required inputMode="numeric" placeholder="123" className={inputClass} /></Field>
          </div>
        )}
        {method === 'bank_transfer' && (
          <div className="grid gap-3">
            <p className="rounded-lg bg-info-50 p-3 text-xs leading-relaxed text-info-600">
              Transfer to <strong>TaskBridge (Pvt) Ltd · Commercial Bank · 1000 2345 6789</strong> and use <strong>{invoice.number}</strong> as the reference.
            </p>
            <Field label="Payment slip"><input type="file" required accept=".pdf,image/*" className="text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface-sunken file:px-3 file:py-2 file:text-xs file:font-bold file:text-ink" /></Field>
          </div>
        )}
        {method === 'cash' && (
          <p className="rounded-lg bg-warning-50 p-3 text-xs text-warning-600">The organization will mark this invoice as paid after collecting cash on site.</p>
        )}
        <p className="flex items-center gap-2 text-[11px] text-faint"><Icon name="shield" size={14} /> Demo payment — no real money is charged.</p>
      </form>
    </Dialog>
  )
}
