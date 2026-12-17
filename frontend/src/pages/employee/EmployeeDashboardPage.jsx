import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import { bookings } from '@/features/bookings/data/mockBookings'
import { getEmployee, leaveBalances, rota, SHIFT_TYPES, TODAY, WEEK_DAYS } from '@/features/employees/data/mockWorkforce'
import { formatShortDate, formatTime, formatWeekday } from '@/lib/format'

export default function EmployeeDashboardPage() {
  const { user, notify } = useOutletContext()
  const employee = getEmployee(user.employeeId)
  const [checkIn, setCheckIn] = useState('07:52')
  const [checkOut, setCheckOut] = useState(null)

  const todayCode = rota[employee.id][WEEK_DAYS.indexOf(TODAY)]
  const myJobs = bookings.filter((b) => b.team.includes(employee.name))
  const upcoming = myJobs.filter((b) => b.date >= TODAY && !['paid', 'closed', 'cancelled'].includes(b.status)).sort((a, b) => a.date.localeCompare(b.date))
  const next = upcoming[0]

  return (
    <>
      <div className="mb-6">
        <p className="text-sm text-muted">{formatShortDate(TODAY)}</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Hi {employee.name.split(' ')[0]}, here's your day</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="grid content-start gap-6">
          <section className="overflow-hidden rounded-2xl bg-navy p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-xs font-extrabold tracking-widest text-brand-light uppercase">Today's shift</p>
                <p className="mt-2 text-2xl font-extrabold">{SHIFT_TYPES[todayCode].label} · {SHIFT_TYPES[todayCode].time}</p>
                <p className="mt-1 text-sm text-on-navy-muted">
                  {checkOut ? `Checked out at ${formatTime(checkOut)}` : checkIn ? `Checked in at ${formatTime(checkIn)} · Office` : 'Not checked in yet'}
                </p>
              </div>
              {!checkIn && <Button size="lg" icon="login" onClick={() => { setCheckIn('08:00'); notify('Checked in — have a great shift!') }}>Check in</Button>}
              {checkIn && !checkOut && <Button size="lg" variant="secondary" icon="logout" onClick={() => { setCheckOut('16:05'); notify('Checked out. Attendance recorded.') }}>Check out</Button>}
              {checkOut && <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-bold"><Icon name="check" size={16} /> Shift complete · 8.2 h</span>}
            </div>
          </section>

          <Card title="Next assignment">
            {next ? (
              <div className="flex flex-wrap items-start gap-5">
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-50 text-center">
                  <span className="text-[11px] font-extrabold text-brand-600 uppercase">{formatWeekday(next.date)}</span>
                  <span className="-mt-2 text-xl font-extrabold text-ink">{next.date.slice(8)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><p className="text-lg font-bold text-ink">{next.service}</p><StatusBadge status={next.status} /></div>
                  <p className="text-sm text-muted">{formatTime(next.start)} – {formatTime(next.end)} · {next.ref}</p>
                  <ul className="mt-3 grid gap-1.5 text-sm text-muted">
                    <li className="flex items-center gap-2"><Icon name="pin" size={15} /> {next.address}, {next.city}</li>
                    <li className="flex items-center gap-2"><Icon name="user" size={15} /> {next.customer}</li>
                    <li className="flex items-center gap-2"><Icon name="users" size={15} /> With {next.team.filter((n) => n !== employee.name).join(', ') || 'no one else'}</li>
                  </ul>
                  {next.requirements && <p className="mt-3 rounded-xl bg-surface-muted p-3 text-xs text-muted">“{next.requirements}”</p>}
                </div>
              </div>
            ) : <p className="text-sm text-subtle">No upcoming assignments.</p>}
            {next && <div className="mt-5 flex gap-2 border-t border-line pt-4"><Button to="/employee/jobs" size="sm">Open my jobs</Button><Button variant="secondary" size="sm" icon="pin">Directions</Button></div>}
          </Card>
        </div>

        <div className="grid content-start gap-4">
          <StatCard label="Hours this week" value={`${employee.hoursThisWeek} h`} hint="of 45 h" icon="clock" tone="info" />
          <StatCard label="My rating" value={`★ ${employee.rating}`} hint={`${employee.jobsCompleted} jobs completed`} icon="star" tone="warning" />
          <StatCard label="Annual leave left" value={`${leaveBalances.Annual.total - leaveBalances.Annual.used} days`} hint={`${leaveBalances.Annual.used} used this year`} icon="calendar" tone="violet" />
        </div>
      </div>
    </>
  )
}
