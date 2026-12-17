import { useOutletContext } from 'react-router'
import Card from '@/components/ui/Card'
import PageHeader from '@/components/ui/PageHeader'
import WeekSchedule from '@/features/employees/components/WeekSchedule'
import { getEmployee, myAttendance, rota, SHIFT_TYPES, WEEK_DAYS } from '@/features/employees/data/mockWorkforce'
import DataTable from '@/components/ui/DataTable'
import StatusBadge from '@/components/ui/StatusBadge'
import { formatShortDate, formatTime } from '@/lib/format'

export default function EmployeeSchedulePage() {
  const { user } = useOutletContext()
  const employee = getEmployee(user.employeeId)
  const shifts = rota[employee.id]
  const working = shifts.filter((c) => ['M', 'A'].includes(c)).length

  return (
    <>
      <PageHeader title="My schedule" description={`${working} shifts this week (${formatShortDate(WEEK_DAYS[0])} – ${formatShortDate(WEEK_DAYS[6])}). Ask your manager to swap a shift.`} />
      <Card padded={false}><WeekSchedule employees={[employee]} rota={rota} showNames={false} /></Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Shift list" padded={false}>
          <ul className="divide-y divide-line">
            {WEEK_DAYS.map((day, i) => (
              <li key={day} className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="font-bold text-ink">{formatShortDate(day)}</span>
                <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${SHIFT_TYPES[shifts[i]].className}`}>{SHIFT_TYPES[shifts[i]].label} {SHIFT_TYPES[shifts[i]].time}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Recent attendance" padded={false}>
          <DataTable rows={myAttendance} rowKey="date" columns={[
            { key: 'date', header: 'Date', render: (r) => formatShortDate(r.date) },
            { key: 'checkIn', header: 'In', render: (r) => formatTime(r.checkIn) },
            { key: 'checkOut', header: 'Out', render: (r) => formatTime(r.checkOut) },
            { key: 'hours', header: 'Hours', render: (r) => `${r.hours} h` },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]} />
        </Card>
      </div>
    </>
  )
}
