import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { bookings } from '@/features/bookings/data/mockBookings'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

// Status changes an employee can make on site.
const EMPLOYEE_ACTIONS = { assigned: ['in_progress', 'Start job'], in_progress: ['completed', 'Mark as completed'] }

export default function EmployeeJobsPage() {
  const { user, notify } = useOutletContext()
  const [tab, setTab] = useState('upcoming')
  const [statuses, setStatuses] = useState({})
  const mine = bookings.filter((b) => b.team.includes(user.name)).map((b) => ({ ...b, status: statuses[b.id] ?? b.status }))
  const done = ['completed', 'invoiced', 'paid', 'closed']
  const visible = mine.filter((b) => (tab === 'upcoming' ? !done.includes(b.status) : done.includes(b.status)))

  return (
    <>
      <PageHeader title="My jobs" description="Jobs you are assigned to. Update the status on site so the customer and your manager stay informed." />
      <Tabs className="mb-5" value={tab} onChange={setTab} tabs={[
        { value: 'upcoming', label: 'Upcoming & active', count: mine.filter((b) => !done.includes(b.status)).length },
        { value: 'done', label: 'Completed', count: mine.filter((b) => done.includes(b.status)).length },
      ]} />

      {visible.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((job) => {
            const action = EMPLOYEE_ACTIONS[job.status]
            return (
              <Card key={job.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-faint">{job.ref}</p>
                    <h2 className="text-lg font-bold text-ink">{job.service}</h2>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-muted">
                  <li className="flex items-center gap-2"><Icon name="calendar" size={15} /> {formatShortDate(job.date)}, {formatTime(job.start)} – {formatTime(job.end)}</li>
                  <li className="flex items-center gap-2"><Icon name="pin" size={15} /> {job.address}, {job.city}</li>
                  <li className="flex items-center gap-2"><Icon name="user" size={15} /> {job.customer} · <a href="tel:+94771234567" className="font-bold text-brand-600">Call</a></li>
                  <li className="flex items-center gap-2"><Icon name="tag" size={15} /> Job value {formatPrice(job.price)}</li>
                </ul>
                {job.requirements && <p className="mt-3 rounded-xl bg-surface-muted p-3 text-xs text-muted">“{job.requirements}”</p>}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="flex -space-x-2">{job.team.map((n) => <span key={n} title={n} className="rounded-full ring-2 ring-surface"><Avatar name={n} size="sm" /></span>)}</span>
                  {action && (
                    <Button size="sm" icon={action[0] === 'completed' ? 'check' : 'zap'} onClick={() => { setStatuses({ ...statuses, [job.id]: action[0] }); notify(`${job.ref}: ${action[1].toLowerCase()} — customer notified`) }}>
                      {action[1]}
                    </Button>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      ) : <Card><EmptyState icon="briefcase" title="No jobs here" description="New assignments from your manager will appear here." /></Card>}
    </>
  )
}
