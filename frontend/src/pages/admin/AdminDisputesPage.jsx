import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { textareaClass } from '@/components/ui/styles'
import { disputes as initialDisputes } from '@/features/admin/data/mockAdmin'
import { formatDate, formatPrice } from '@/lib/format'

const priorityTone = { high: 'danger', medium: 'warning', low: 'neutral' }

export default function AdminDisputesPage() {
  const { notify } = useOutletContext()
  const [items, setItems] = useState(initialDisputes)
  const [tab, setTab] = useState('open')
  const [selectedId, setSelectedId] = useState(initialDisputes[0].id)

  const visible = items.filter((d) => (tab === 'open' ? d.status !== 'resolved' : d.status === 'resolved'))
  const selected = items.find((d) => d.id === selectedId && visible.includes(d)) ?? visible[0]

  const update = (status, message) => {
    setItems(items.map((d) => (d.id === selected.id ? { ...d, status } : d)))
    notify(message)
  }

  return (
    <>
      <PageHeader title="Complaints & disputes" description="Investigate customer complaints and payment disputes between customers and organizations." />
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card padded={false}>
          <Tabs className="px-3" value={tab} onChange={setTab} tabs={[
            { value: 'open', label: 'Open', count: items.filter((d) => d.status !== 'resolved').length },
            { value: 'resolved', label: 'Resolved', count: items.filter((d) => d.status === 'resolved').length },
          ]} />
          <ul className="divide-y divide-line">
            {visible.map((d) => (
              <li key={d.id}>
                <button type="button" onClick={() => setSelectedId(d.id)}
                  className={`block w-full cursor-pointer px-5 py-4 text-left transition ${selected?.id === d.id ? 'bg-brand-50' : 'hover:bg-surface-muted'}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-faint">{d.id}</span>
                    <Badge tone={priorityTone[d.priority]}>{d.priority}</Badge>
                    <Badge tone={d.type === 'dispute' ? 'violet' : 'info'}>{d.type}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-ink">{d.subject}</p>
                  <p className="text-xs text-subtle">{d.customer} vs {d.organization}</p>
                </button>
              </li>
            ))}
          </ul>
        </Card>

        {selected ? (
          <Card
            title={selected.subject}
            description={`${selected.id} · job ${selected.ref} · opened ${formatDate(selected.opened)}`}
            action={<StatusBadge status={selected.status} />}
          >
            <dl className="grid gap-4 sm:grid-cols-3">
              <div><dt className="text-xs text-subtle">Customer</dt><dd className="text-sm font-bold text-ink">{selected.customer}</dd></div>
              <div><dt className="text-xs text-subtle">Organization</dt><dd className="text-sm font-bold text-ink">{selected.organization}</dd></div>
              <div><dt className="text-xs text-subtle">Amount in dispute</dt><dd className="text-sm font-bold text-ink">{selected.amount ? formatPrice(selected.amount) : '—'}</dd></div>
            </dl>
            <div className="mt-5 rounded-xl bg-surface-muted p-4">
              <p className="text-xs font-extrabold text-ink">Customer statement</p>
              <p className="mt-1 text-sm text-muted">{selected.description}</p>
            </div>
            {selected.status !== 'resolved' && (
              <form className="mt-5 grid gap-4" onSubmit={(e) => { e.preventDefault(); update('resolved', `${selected.id} resolved — both parties notified`) }}>
                <Field label="Resolution note" required hint="Sent to both the customer and the organization.">
                  <textarea required className={textareaClass} placeholder="Describe the outcome and any refund…" />
                </Field>
                <div className="flex flex-wrap justify-end gap-2">
                  {selected.status === 'open' && <Button variant="secondary" onClick={() => update('investigating', `${selected.id} marked as investigating`)}>Start investigation</Button>}
                  {selected.amount && <Button variant="secondary" onClick={() => notify(`Refund of ${formatPrice(selected.amount)} issued`)}>Issue refund</Button>}
                  <Button type="submit" icon="check">Resolve</Button>
                </div>
              </form>
            )}
          </Card>
        ) : <Card><EmptyState icon="check" title="No disputes here" /></Card>}
      </div>
    </>
  )
}
