import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { bookings } from '@/features/bookings/data/mockBookings'
import { getEmployee, leaveRequests } from '@/features/employees/data/mockWorkforce'
import { formatShortDate } from '@/lib/format'

/** Jobs the employee is already assigned to during the requested leave. */
const clashes = (leave) => {
  const name = getEmployee(leave.employeeId).name
  return bookings.filter((b) => b.team.includes(name) && b.date >= leave.from && b.date <= leave.to && !['cancelled', 'paid', 'closed'].includes(b.status))
}

export default function LeavePage() {
  const { notify } = useOutletContext()
  const [requests, setRequests] = useState(leaveRequests)
  const [tab, setTab] = useState('pending')
  const visible = requests.filter((r) => (tab === 'pending' ? r.status === 'pending' : r.status !== 'pending'))

  const decide = (request, status) => {
    setRequests(requests.map((r) => (r.id === request.id ? { ...r, status } : r)))
    notify(`Leave ${status} for ${getEmployee(request.employeeId).name} — employee notified`)
  }

  return (
    <>
      <PageHeader title="Leave requests" description="Approved leave automatically blocks the employee from shifts and job allocation." />
      <Card padded={false}>
        <Tabs className="px-3" value={tab} onChange={setTab} tabs={[
          { value: 'pending', label: 'Awaiting approval', count: requests.filter((r) => r.status === 'pending').length },
          { value: 'history', label: 'History' },
        ]} />
        {visible.length ? (
          <ul className="divide-y divide-line">
            {visible.map((r) => {
              const employee = getEmployee(r.employeeId)
              const conflictJobs = clashes(r)
              return (
                <li key={r.id} className="flex flex-wrap items-start gap-4 p-5">
                  <Avatar name={employee.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-ink">{employee.name}</p>
                      <Badge tone={r.type === 'Sick' ? 'danger' : r.type === 'Annual' ? 'info' : 'neutral'}>{r.type} leave</Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink">
                      {formatShortDate(r.from)}{r.days > 1 && ` – ${formatShortDate(r.to)}`} <span className="text-subtle">· {r.days} day{r.days > 1 ? 's' : ''}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted">“{r.reason}”</p>
                    <p className="mt-1 text-[11px] text-faint">Submitted {formatShortDate(r.submitted)}</p>
                    {r.status === 'pending' && conflictJobs.length > 0 && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-warning-50 px-2.5 py-1.5 text-xs font-bold text-warning-600">
                        <Icon name="alert" size={13} /> Assigned to {conflictJobs.map((j) => j.ref).join(', ')} during this leave — reassign if approved
                      </p>
                    )}
                  </div>
                  {r.status === 'pending' ? (
                    <div className="flex gap-2">
                      <Button size="sm" variant="danger-outline" onClick={() => decide(r, 'rejected')}>Reject</Button>
                      <Button size="sm" icon="check" onClick={() => decide(r, 'approved')}>Approve</Button>
                    </div>
                  ) : <StatusBadge status={r.status} />}
                </li>
              )
            })}
          </ul>
        ) : <EmptyState icon="clipboard" title="No pending requests" description="You're all caught up." />}
      </Card>
    </>
  )
}
