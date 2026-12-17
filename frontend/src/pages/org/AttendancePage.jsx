import Avatar from '@/components/ui/Avatar'
import BarChart from '@/components/ui/BarChart'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import { attendanceToday, employees, getEmployee, TODAY } from '@/features/employees/data/mockWorkforce'
import { formatShortDate, formatTime } from '@/lib/format'

export default function AttendancePage() {
  const count = (status) => attendanceToday.filter((a) => a.status === status).length
  const rows = attendanceToday.map((a) => ({ ...a, id: a.employeeId, employee: getEmployee(a.employeeId) }))

  return (
    <>
      <PageHeader title="Attendance" description={`Today, ${formatShortDate(TODAY)}`} actions={<Button variant="secondary" icon="download">Export</Button>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Present" value={count('present')} icon="check" />
        <StatCard label="Late" value={count('late')} hint="After 08:15" icon="clock" tone="warning" />
        <StatCard label="Absent" value={count('absent')} hint="No check-in, no leave" icon="alert" tone="danger" />
        <StatCard label="On leave / off" value={count('on_leave') + count('off')} icon="calendar" tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card title="Today's check-ins" padded={false}>
          <DataTable rows={rows} columns={[
            { key: 'employee', header: 'Employee', render: (r) => <span className="flex items-center gap-3"><Avatar name={r.employee.name} size="sm" /><span className="font-bold text-ink">{r.employee.name}</span></span> },
            { key: 'checkIn', header: 'Check in', render: (r) => (r.checkIn ? formatTime(r.checkIn) : '—') },
            { key: 'checkOut', header: 'Check out', render: (r) => (r.checkOut ? formatTime(r.checkOut) : r.checkIn ? <span className="text-xs text-brand-600">On duty</span> : '—') },
            { key: 'location', header: 'Location', render: (r) => r.location || '—' },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]} />
        </Card>
        <Card title="Hours this week" description="Per employee, limit 45 h">
          <BarChart data={employees.map((e) => ({ label: e.name.split(' ')[0], value: e.hoursThisWeek }))} format={(v) => `${v} h`} highlightLast={false} height={200} />
        </Card>
      </div>
    </>
  )
}
