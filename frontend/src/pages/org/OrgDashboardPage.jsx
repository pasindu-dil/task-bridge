import { Link, useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import BarChart from '@/components/ui/BarChart'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import JobSummaryRow from '@/features/bookings/components/JobSummaryRow'
import { organizationBookings } from '@/features/bookings/data/mockBookings'
import { attendanceToday, employees, getEmployee, leaveRequests, TODAY } from '@/features/employees/data/mockWorkforce'
import { monthlyRevenue } from '@/features/finance/data/mockFinance'
import { formatPrice, formatShortDate } from '@/lib/format'

export default function OrgDashboardPage() {
  const { user } = useOutletContext()
  const jobs = organizationBookings(user.organizationId)
  const pending = jobs.filter((j) => j.status === 'pending')
  const active = jobs.filter((j) => ['accepted', 'assigned', 'in_progress'].includes(j.status))
  const upcoming = jobs.filter((j) => j.date >= TODAY && !['cancelled', 'paid', 'closed'].includes(j.status)).sort((a, b) => a.date.localeCompare(b.date))
  const onDuty = attendanceToday.filter((a) => ['present', 'late'].includes(a.status)).length
  const pendingLeave = leaveRequests.filter((l) => l.status === 'pending')
  const thisMonth = monthlyRevenue.at(-1).value
  const lastMonth = monthlyRevenue.at(-2).value

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{formatShortDate(TODAY)}</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">{user.organization}</h1>
        </div>
        <div className="flex gap-2">
          <Button to="/org/schedule" variant="secondary" icon="calendar">Schedule</Button>
          <Button to="/org/requests" icon="inbox">Review requests ({pending.length})</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (Dec)" value={formatPrice(thisMonth)} trend={`+${(((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1)}%`} hint="vs Nov" icon="wallet" />
        <StatCard label="Active jobs" value={active.length} hint={`${upcoming.length} scheduled ahead`} icon="briefcase" tone="info" />
        <StatCard label="Pending requests" value={pending.length} hint="Respond within 2 hrs" icon="inbox" tone="warning" />
        <StatCard label="Team on duty today" value={`${onDuty}/${employees.length}`} hint={`${attendanceToday.filter((a) => a.status === 'on_leave').length} on leave`} icon="users" tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="grid content-start gap-6">
          <Card title="Revenue" description="Last 6 months" action={<Button to="/org/reports" variant="ghost" size="sm" iconRight="arrow">Reports</Button>}>
            <BarChart data={monthlyRevenue} format={formatPrice} />
          </Card>

          <Card title="Upcoming jobs" action={<Button to="/org/jobs" variant="ghost" size="sm" iconRight="arrow">All jobs</Button>} padded={false}>
            <div className="p-2">
              {upcoming.map((j) => <JobSummaryRow key={j.id} job={j} to={`/org/jobs/${j.id}`} subtitle={`${j.customer} · ${j.city}${j.team.length ? ` · ${j.team.length} assigned` : ' · needs team'}`} />)}
            </div>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="New booking requests" padded={false}>
            <ul className="divide-y divide-line">
              {pending.map((j) => (
                <li key={j.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-ink">{j.service}</p>
                      <p className="text-xs text-subtle">{j.customer} · {formatShortDate(j.date)}</p>
                    </div>
                    <span className="text-sm font-bold text-ink">{formatPrice(j.price)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-3"><Button to="/org/requests" variant="secondary" size="sm" className="w-full">Review all requests</Button></div>
          </Card>

          <Card title="Leave awaiting approval" action={<Link to="/org/leave" className="text-xs font-bold text-brand-600">View all</Link>} padded={false}>
            <ul className="divide-y divide-line">
              {pendingLeave.map((l) => {
                const emp = getEmployee(l.employeeId)
                return (
                  <li key={l.id} className="flex items-center gap-3 px-5 py-3">
                    <Avatar name={emp.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink">{emp.name}</p>
                      <p className="text-xs text-subtle">{l.type} · {formatShortDate(l.from)}{l.days > 1 ? ` (${l.days} days)` : ''}</p>
                    </div>
                    <StatusBadge status={l.status} />
                  </li>
                )
              })}
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}
