import { useMemo, useState } from 'react'
import { useOutletContext, useParams } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import StatusBadge from '@/components/ui/StatusBadge'
import Timeline from '@/components/ui/Timeline'
import { getBooking } from '@/features/bookings/data/mockBookings'
import { employees, leaveRequests, rota } from '@/features/employees/data/mockWorkforce'
import { rankEmployees } from '@/features/employees/lib/allocateEmployees'
import { TAX_RATE } from '@/features/finance/data/mockFinance'
import { buildLifecycle, nextStatus } from '@/features/jobs/lib/lifecycle'
import { formatPrice, formatShortDate, formatStatus, formatTime } from '@/lib/format'

const ACTION_LABELS = {
  accepted: 'Accept job', assigned: 'Confirm team', in_progress: 'Start job', completed: 'Mark completed',
  invoiced: 'Generate invoice', paid: 'Record payment', closed: 'Close job',
}

function JobDetail({ booking }) {
  const { notify } = useOutletContext()
  const [status, setStatus] = useState(booking.status)
  const [team, setTeam] = useState(() => employees.filter((e) => booking.team.includes(e.name)).map((e) => e.id))
  const [manual, setManual] = useState(false)

  const ranking = useMemo(() => rankEmployees(booking, { employees, rota, leaveRequests }), [booking])
  const needed = booking.price > 9000 ? 2 : 1
  const next = nextStatus(status)
  const canEditTeam = ['accepted', 'assigned'].includes(status)
  const tax = Math.round(booking.price * TAX_RATE)

  const toggle = (id) => {
    setManual(true)
    setTeam(team.includes(id) ? team.filter((t) => t !== id) : [...team, id])
  }
  const autoAssign = () => {
    setManual(false)
    setTeam(ranking.filter((r) => r.eligible).slice(0, needed).map((r) => r.employee.id))
    notify('Best-matched employees selected automatically')
  }
  const advance = () => {
    if (next === 'assigned' && !team.length) return notify('Select at least one employee first')
    setStatus(next)
    notify(next === 'invoiced' ? `Invoice generated: ${formatPrice(booking.price + tax)} (customer notified)` : `Status updated to ${formatStatus(next)} — customer notified`)
  }

  return (
    <>
      <PageHeader
        back={{ to: '/org/jobs', label: 'Jobs' }}
        title={booking.service}
        meta={<StatusBadge status={status} />}
        description={`${booking.ref} · ${booking.customer}`}
        actions={(
          <>
            {!['closed', 'cancelled', 'paid'].includes(status) && <Button variant="danger-outline" onClick={() => { setStatus('cancelled'); notify('Job cancelled — customer notified') }}>Cancel job</Button>}
            {next && status !== 'invoiced' && <Button icon="arrow" onClick={advance}>{ACTION_LABELS[next]}</Button>}
            {status === 'invoiced' && <Badge tone="violet">Awaiting customer payment</Badge>}
          </>
        )}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="grid content-start gap-6">
          <Card
            title="Employee allocation"
            description="Ranked automatically by skills, shift, approved leave and current workload."
            action={canEditTeam && <Button size="sm" variant="secondary" icon="zap" onClick={autoAssign}>Auto-assign best {needed}</Button>}
            padded={false}
          >
            {manual && canEditTeam && (
              <p className="flex items-center gap-2 border-b border-line bg-warning-50 px-5 py-2.5 text-xs font-bold text-warning-600">
                <Icon name="alert" size={14} /> Manual override — your selection differs from the automatic suggestion.
              </p>
            )}
            <ul className="divide-y divide-line">
              {ranking.map(({ employee, score, eligible, reasons, blockers }) => {
                const chosen = team.includes(employee.id)
                return (
                  <li key={employee.id} className={`flex flex-wrap items-center gap-4 px-5 py-4 ${chosen ? 'bg-brand-50/60' : ''} ${!eligible ? 'opacity-60' : ''}`}>
                    <Avatar name={employee.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-ink">{employee.name}</p>
                        <span className="text-xs text-subtle">{employee.title} · ★ {employee.rating}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {blockers.map((b) => <Badge key={b} tone="danger">{b}</Badge>)}
                        {reasons.map((r) => <Badge key={r} tone={r.includes('active') || r.includes('limit') || r.includes('overtime') ? 'warning' : 'neutral'}>{r}</Badge>)}
                      </div>
                    </div>
                    <div className="w-28">
                      <div className="mb-1 flex justify-between text-[11px]"><span className="text-subtle">Match</span><strong className="text-ink">{score}%</strong></div>
                      <ProgressBar value={score} tone={score >= 70 ? 'brand' : score >= 45 ? 'warning' : 'danger'} label={`${employee.name} match score`} />
                    </div>
                    {canEditTeam
                      ? <Button size="sm" variant={chosen ? 'primary' : 'secondary'} icon={chosen ? 'check' : 'plus'} disabled={!eligible && !chosen} onClick={() => toggle(employee.id)}>{chosen ? 'Assigned' : 'Assign'}</Button>
                      : chosen && <Badge tone="brand">Assigned</Badge>}
                  </li>
                )
              })}
            </ul>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="Job details">
            <dl className="grid gap-3 text-sm text-muted">
              <div className="flex items-center gap-3"><Icon name="calendar" size={16} /> {formatShortDate(booking.date)}, {formatTime(booking.start)} – {formatTime(booking.end)}</div>
              <div className="flex items-center gap-3"><Icon name="pin" size={16} /> {booking.address}, {booking.city}</div>
              <div className="flex items-center gap-3"><Icon name="user" size={16} /> {booking.customer}</div>
              <div className="flex items-center gap-3"><Icon name="users" size={16} /> {team.length} of {needed} employees assigned</div>
            </dl>
            {booking.requirements && <p className="mt-4 rounded-xl bg-surface-muted p-3 text-xs text-muted">“{booking.requirements}”</p>}
            <dl className="mt-4 grid gap-1.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-subtle">Agreed price</dt><dd className="text-ink">{formatPrice(booking.price)}</dd></div>
              <div className="flex justify-between"><dt className="text-subtle">VAT (18%)</dt><dd className="text-ink">{formatPrice(tax)}</dd></div>
              <div className="flex justify-between font-extrabold text-ink"><dt>Invoice total</dt><dd>{formatPrice(booking.price + tax)}</dd></div>
            </dl>
          </Card>
          <Card title="Lifecycle"><Timeline items={buildLifecycle(status)} /></Card>
        </div>
      </div>
    </>
  )
}

export default function OrgJobDetailPage() {
  const { jobId } = useParams()
  const booking = getBooking(jobId)
  if (!booking) return <EmptyState icon="briefcase" title="Job not found" action={<Button to="/org/jobs">Back to jobs</Button>} />
  return <JobDetail key={booking.id} booking={booking} />
}
