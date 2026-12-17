import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import StatusBadge from '@/components/ui/StatusBadge'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { availability as initialAvailability, leaveBalances, leaveRequests } from '@/features/employees/data/mockWorkforce'
import { formatShortDate } from '@/lib/format'

export default function EmployeeLeavePage() {
  const { user, notify } = useOutletContext()
  const [requests, setRequests] = useState(leaveRequests.filter((l) => l.employeeId === user.employeeId))
  const [availability, setAvailability] = useState(initialAvailability)
  const [open, setOpen] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const days = Math.round((new Date(data.to) - new Date(data.from)) / 86400000) + 1
    setRequests([{ id: Date.now(), employeeId: user.employeeId, ...data, days, status: 'pending', submitted: '2026-12-17' }, ...requests])
    setOpen(false)
    notify('Leave request sent to your manager')
  }

  const updateDay = (day, changes) => setAvailability(availability.map((a) => (a.day === day ? { ...a, ...changes } : a)))

  return (
    <>
      <PageHeader title="Leave & availability" description="Request time off and tell your manager when you can work." actions={<Button icon="plus" onClick={() => setOpen(true)}>Request leave</Button>} />

      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(leaveBalances).map(([type, b]) => (
          <div key={type} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-baseline justify-between"><span className="text-xs font-bold text-subtle">{type} leave</span><span className="text-xs text-faint">{b.used}/{b.total} used</span></div>
            <strong className="mt-2 block text-2xl font-extrabold text-ink">{b.total - b.used} days left</strong>
            <div className="mt-3"><ProgressBar value={b.used} max={b.total} tone={b.used / b.total > 0.7 ? 'warning' : 'brand'} label={`${type} leave used`} /></div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card title="My leave requests" padded={false}>
          <DataTable rows={requests} empty="No leave requests yet." columns={[
            { key: 'type', header: 'Type', render: (r) => <span className="font-bold text-ink">{r.type}</span> },
            { key: 'dates', header: 'Dates', render: (r) => `${formatShortDate(r.from)}${r.days > 1 ? ` – ${formatShortDate(r.to)}` : ''}` },
            { key: 'days', header: 'Days' },
            { key: 'reason', header: 'Reason' },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]} />
        </Card>

        <Card title="Weekly availability" description="Used by automatic scheduling." padded={false}>
          <ul className="divide-y divide-line">
            {availability.map((a) => (
              <li key={a.day} className="flex items-center gap-3 px-5 py-3">
                <label className="flex w-32 cursor-pointer items-center gap-2 text-sm font-bold text-ink">
                  <input type="checkbox" checked={a.available} onChange={(e) => updateDay(a.day, { available: e.target.checked, from: a.from || '08:00', to: a.to || '16:00' })} className="size-4 accent-brand-500" />
                  {a.day}
                </label>
                {a.available ? (
                  <span className="flex flex-1 items-center gap-2">
                    <input type="time" value={a.from} onChange={(e) => updateDay(a.day, { from: e.target.value })} aria-label={`${a.day} from`} className={`${inputClass} h-9`} />
                    <span className="text-xs text-subtle">to</span>
                    <input type="time" value={a.to} onChange={(e) => updateDay(a.day, { to: e.target.value })} aria-label={`${a.day} to`} className={`${inputClass} h-9`} />
                  </span>
                ) : <span className="flex-1 text-sm text-faint">Unavailable</span>}
              </li>
            ))}
          </ul>
          <div className="border-t border-line p-4"><Button className="w-full" onClick={() => notify('Availability saved')}>Save availability</Button></div>
        </Card>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Request leave"
        footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" form="leave-form">Submit request</Button></>}
      >
        <form id="leave-form" onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Leave type" required className="sm:col-span-2">
            <select name="type" className={selectClass}>{Object.keys(leaveBalances).map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field label="From" required><input name="from" type="date" required min="2026-12-18" className={inputClass} /></Field>
          <Field label="To" required><input name="to" type="date" required min="2026-12-18" className={inputClass} /></Field>
          <Field label="Reason" required className="sm:col-span-2"><textarea name="reason" required className={textareaClass} /></Field>
          <Field label="Supporting document" hint="Required for sick leave over 1 day." className="sm:col-span-2">
            <input type="file" accept=".pdf,image/*" className="text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface-sunken file:px-3 file:py-2 file:text-xs file:font-bold file:text-ink" />
          </Field>
        </form>
      </Dialog>
    </>
  )
}
