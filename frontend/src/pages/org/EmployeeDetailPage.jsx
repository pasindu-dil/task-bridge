import { useParams } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import WeekSchedule from '@/features/employees/components/WeekSchedule'
import { employeePayments, getEmployee, leaveRequests, rota } from '@/features/employees/data/mockWorkforce'
import { formatDate, formatPrice, formatShortDate } from '@/lib/format'

export default function EmployeeDetailPage() {
  const { employeeId } = useParams()
  const employee = getEmployee(employeeId)
  if (!employee) return <EmptyState icon="users" title="Employee not found" action={<Button to="/org/employees">Back to employees</Button>} />

  const leave = leaveRequests.filter((l) => l.employeeId === employee.id)
  const pay = employeePayments.filter((p) => p.employeeId === employee.id)

  return (
    <>
      <PageHeader back={{ to: '/org/employees', label: 'Employees' }} title={employee.name} meta={<StatusBadge status={employee.status} />} description={employee.title}
        actions={<><Button variant="secondary" icon="settings">Edit</Button><Button variant="danger-outline">Deactivate</Button></>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Rating" value={`★ ${employee.rating || '—'}`} hint="From customer reviews" icon="star" tone="warning" />
        <StatCard label="Jobs completed" value={employee.jobsCompleted} hint={`${employee.activeJobs} active now`} icon="briefcase" />
        <StatCard label="Hours this week" value={`${employee.hoursThisWeek} h`} hint="Limit 45 h" icon="clock" tone="info" />
        <StatCard label="Hourly rate" value={formatPrice(employee.hourlyRate)} hint={`Since ${formatDate(employee.joined)}`} icon="wallet" tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[320px_1fr]">
        <div className="grid content-start gap-6">
          <Card title="Profile">
            <div className="mb-4 flex items-center gap-3"><Avatar name={employee.name} size="lg" /><div><p className="font-bold text-ink">{employee.name}</p><p className="text-xs text-subtle">NIC {employee.nic}</p></div></div>
            <ul className="grid gap-2.5 text-sm text-muted">
              <li className="flex items-center gap-3"><Icon name="phone" size={16} /> {employee.phone}</li>
              <li className="flex items-center gap-3"><Icon name="mail" size={16} /> {employee.email}</li>
              <li className="flex items-center gap-3"><Icon name="pin" size={16} /> {employee.district}</li>
            </ul>
          </Card>
          <Card title="Skills & qualifications">
            <div className="flex flex-wrap gap-2">{employee.skills.map((s) => <Badge key={s} tone="brand">{s}</Badge>)}</div>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="This week" padded={false}><WeekSchedule employees={[employee]} rota={rota} showNames={false} /></Card>
          <Card title="Leave history" padded={false}>
            <DataTable rows={leave} empty="No leave requests." columns={[
              { key: 'type', header: 'Type' },
              { key: 'dates', header: 'Dates', render: (r) => `${formatShortDate(r.from)}${r.days > 1 ? ` – ${formatShortDate(r.to)}` : ''}` },
              { key: 'days', header: 'Days' },
              { key: 'reason', header: 'Reason' },
              { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]} />
          </Card>
          <Card title="Payments" padded={false}>
            <DataTable rows={pay} empty="No payment records yet." columns={[
              { key: 'period', header: 'Period', render: (r) => <span className="font-bold text-ink">{r.period}</span> },
              { key: 'hours', header: 'Hours' },
              { key: 'gross', header: 'Gross', render: (r) => formatPrice(r.gross) },
              { key: 'net', header: 'Net pay', render: (r) => <span className="font-bold text-ink">{formatPrice(r.net)}</span> },
              { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]} />
          </Card>
        </div>
      </div>
    </>
  )
}
