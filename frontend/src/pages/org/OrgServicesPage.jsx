import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { organizationServices } from '@/features/bookings/data/mockBookings'
import { categories } from '@/features/services/data/mockServices'
import { formatPrice } from '@/lib/format'

const PRICING = { fixed: 'Fixed price', hourly: 'Per hour', quote: 'Starting from (quote)' }

function Toggle({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange}
      className={`relative h-6 w-11 cursor-pointer rounded-full transition ${checked ? 'bg-brand-500' : 'bg-line-strong'}`}>
      <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${checked ? 'left-5.5' : 'left-0.5'}`} />
    </button>
  )
}

export default function OrgServicesPage() {
  const { notify } = useOutletContext()
  const [services, setServices] = useState(organizationServices)
  const [editing, setEditing] = useState(null) // service or {} for new

  const save = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const values = { ...data, price: Number(data.price), durationHrs: Number(data.durationHrs), staff: Number(data.staff) }
    setServices(editing.id
      ? services.map((s) => (s.id === editing.id ? { ...s, ...values } : s))
      : [...services, { ...values, id: Date.now(), active: true, bookings: 0 }])
    notify(editing.id ? 'Service updated' : 'Service added — it is now visible to customers')
    setEditing(null)
  }

  return (
    <>
      <PageHeader title="Services & pricing" description="What customers can book directly from your profile." actions={<Button icon="plus" onClick={() => setEditing({})}>Add service</Button>} />
      <Card padded={false}>
        <DataTable rows={services} columns={[
          { key: 'name', header: 'Service', render: (r) => <><span className="block font-bold text-ink">{r.name}</span><span className="text-xs text-subtle">{categories.find((c) => c.slug === r.category)?.name}</span></> },
          { key: 'pricing', header: 'Pricing', render: (r) => <><span className="block font-bold text-ink">{formatPrice(r.price)}{r.pricingType === 'hourly' && ' / hr'}</span><span className="text-xs text-subtle">{PRICING[r.pricingType]}</span></> },
          { key: 'duration', header: 'Duration', render: (r) => `~${r.durationHrs} hrs` },
          { key: 'staff', header: 'Staff', render: (r) => `${r.staff} person${r.staff > 1 ? 's' : ''}` },
          { key: 'bookings', header: 'Bookings', render: (r) => <Badge>{r.bookings} this year</Badge> },
          { key: 'active', header: 'Visible', render: (r) => <Toggle checked={r.active} label={`${r.name} visible`} onChange={() => setServices(services.map((s) => (s.id === r.id ? { ...s, active: !s.active } : s)))} /> },
          { key: 'edit', header: '', className: 'text-right', render: (r) => <Button size="sm" variant="ghost" onClick={() => setEditing(r)}>Edit</Button> },
        ]} />
      </Card>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing?.id ? 'Edit service' : 'Add service'}
        footer={<><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit" form="service-form">Save service</Button></>}
      >
        {editing && (
          <form id="service-form" onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Service name" required className="sm:col-span-2"><input name="name" required defaultValue={editing.name} className={inputClass} /></Field>
            <Field label="Category" required>
              <select name="category" defaultValue={editing.category ?? 'deep-cleaning'} className={selectClass}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
            </Field>
            <Field label="Pricing type" required>
              <select name="pricingType" defaultValue={editing.pricingType ?? 'fixed'} className={selectClass}>{Object.entries(PRICING).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            </Field>
            <Field label="Price (Rs.)" required><input name="price" type="number" min="0" step="100" required defaultValue={editing.price} className={inputClass} /></Field>
            <Field label="Duration (hrs)" required><input name="durationHrs" type="number" min="0.5" step="0.5" required defaultValue={editing.durationHrs ?? 2} className={inputClass} /></Field>
            <Field label="Staff required" required><input name="staff" type="number" min="1" required defaultValue={editing.staff ?? 1} className={inputClass} /></Field>
            <Field label="Description" className="sm:col-span-2"><textarea name="description" className={textareaClass} placeholder="What's included…" /></Field>
          </form>
        )}
      </Dialog>
    </>
  )
}
