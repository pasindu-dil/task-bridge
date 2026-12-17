import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Dialog from '@/components/ui/Dialog'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import WeekSchedule from '@/features/employees/components/WeekSchedule'
import { employees, rota as initialRota, SHIFT_TYPES, WEEK_DAYS } from '@/features/employees/data/mockWorkforce'
import { formatShortDate } from '@/lib/format'

const MIN_STAFF_PER_DAY = 4

export default function SchedulePage() {
  const { notify } = useOutletContext()
  const [rota, setRota] = useState(initialRota)
  const [editing, setEditing] = useState(null) // { employee, dayIndex }

  // Conflict detection: understaffed days and employees over 6 shifts.
  const staffPerDay = WEEK_DAYS.map((_, i) => employees.filter((e) => ['M', 'A'].includes(rota[e.id]?.[i])).length)
  const conflicts = [
    ...staffPerDay.flatMap((count, i) => count < MIN_STAFF_PER_DAY ? [{ key: `day-${i}`, text: `${formatShortDate(WEEK_DAYS[i])}: only ${count} on shift (minimum ${MIN_STAFF_PER_DAY})` }] : []),
    ...employees.flatMap((e) => (rota[e.id] ?? []).filter((c) => ['M', 'A'].includes(c)).length > 6 ? [{ key: `emp-${e.id}`, text: `${e.name} has no day off this week` }] : []),
    { key: 'job-47', text: 'TB-2612-0047 (Fri, 18 Dec, 1 PM) has no team assigned yet' },
  ]

  const setShift = (code) => {
    const { employee, dayIndex } = editing
    setRota({ ...rota, [employee.id]: rota[employee.id].map((c, i) => (i === dayIndex ? code : c)) })
    setEditing(null)
  }

  return (
    <>
      <PageHeader
        title="Shift schedule"
        description={`Week of ${formatShortDate(WEEK_DAYS[0])} – ${formatShortDate(WEEK_DAYS[6])}. Click a cell to change a shift.`}
        actions={(
          <>
            <div className="flex items-center rounded-lg border border-line bg-surface">
              <button type="button" aria-label="Previous week" className="grid size-10 cursor-pointer place-items-center text-muted hover:text-ink"><Icon name="chevronLeft" size={18} /></button>
              <span className="px-2 text-sm font-bold text-ink">This week</span>
              <button type="button" aria-label="Next week" className="grid size-10 cursor-pointer place-items-center text-muted hover:text-ink"><Icon name="chevronRight" size={18} /></button>
            </div>
            <Button icon="zap" onClick={() => notify('Next week generated from availability, leave and booked jobs')}>Auto-generate next week</Button>
          </>
        )}
      />

      {conflicts.length > 0 && (
        <div className="mb-6 rounded-2xl border border-warning-500/30 bg-warning-50 p-4">
          <p className="flex items-center gap-2 text-sm font-extrabold text-warning-600"><Icon name="alert" size={16} /> {conflicts.length} scheduling issue{conflicts.length > 1 ? 's' : ''}</p>
          <ul className="mt-2 grid gap-1 pl-6 text-sm text-warning-600">{conflicts.map((c) => <li key={c.key} className="list-disc">{c.text}</li>)}</ul>
        </div>
      )}

      <Card padded={false}>
        <WeekSchedule employees={employees} rota={rota} onCellClick={(employee, dayIndex) => setEditing({ employee, dayIndex })} />
        <div className="flex flex-wrap items-center gap-4 border-t border-line px-5 py-3 text-xs text-subtle">
          {Object.entries(SHIFT_TYPES).map(([code, s]) => (
            <span key={code} className="flex items-center gap-1.5"><span className={`size-3 rounded border ${s.className}`} /> {s.label} {s.time && `(${s.time})`}</span>
          ))}
          <span className="ml-auto">Staff on shift per day: {staffPerDay.join(' · ')}</span>
        </div>
      </Card>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        size="sm"
        title="Change shift"
        description={editing ? `${editing.employee.name} · ${formatShortDate(WEEK_DAYS[editing.dayIndex])}` : ''}
      >
        <div className="grid gap-2">
          {Object.entries(SHIFT_TYPES).map(([code, s]) => (
            <button key={code} type="button" onClick={() => setShift(code)}
              className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold transition hover:brightness-95 ${s.className} ${editing && rota[editing.employee.id][editing.dayIndex] === code ? 'ring-2 ring-brand-500' : ''}`}>
              {s.label}<span className="text-xs font-normal">{s.time}</span>
            </button>
          ))}
        </div>
      </Dialog>
    </>
  )
}
