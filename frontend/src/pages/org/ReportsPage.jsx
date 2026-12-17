import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import BarChart from '@/components/ui/BarChart'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import StatCard from '@/components/ui/StatCard'
import { organizationBookings, organizationServices } from '@/features/bookings/data/mockBookings'
import { employees } from '@/features/employees/data/mockWorkforce'
import { monthlyRevenue } from '@/features/finance/data/mockFinance'
import { formatPrice, formatStatus } from '@/lib/format'

export default function ReportsPage() {
  const { user } = useOutletContext()
  const jobs = organizationBookings(user.organizationId)
  const total = monthlyRevenue.reduce((s, m) => s + m.value, 0)
  const byStatus = Object.entries(jobs.reduce((acc, j) => ({ ...acc, [j.status]: (acc[j.status] ?? 0) + 1 }), {}))
  const topServices = [...organizationServices].sort((a, b) => b.bookings - a.bookings).slice(0, 5)
  const maxBookings = topServices[0].bookings

  return (
    <>
      <PageHeader
        title="Reports"
        description="Operational performance for July – December 2026."
        actions={<><Button variant="secondary" icon="download">Download PDF</Button><Button variant="secondary" icon="download">Export CSV</Button></>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (6 months)" value={formatPrice(total)} trend="+54%" hint="Jul → Dec" icon="wallet" />
        <StatCard label="Average job value" value={formatPrice(Math.round(jobs.reduce((s, j) => s + j.price, 0) / jobs.length))} icon="tag" tone="info" />
        <StatCard label="Customer rating" value="★ 4.9" hint="186 reviews" icon="star" tone="warning" />
        <StatCard label="On-time arrival" value="94%" trend="+3%" hint="vs last quarter" icon="clock" tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Monthly revenue"><BarChart data={monthlyRevenue} format={formatPrice} /></Card>
        <Card title="Most booked services">
          <ul className="grid gap-4">
            {topServices.map((s) => (
              <li key={s.id}>
                <div className="mb-1.5 flex justify-between text-sm"><span className="font-bold text-ink">{s.name}</span><span className="text-subtle">{s.bookings} bookings</span></div>
                <ProgressBar value={s.bookings} max={maxBookings} label={s.name} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card title="Employee performance" padded={false}>
          <DataTable rows={[...employees].sort((a, b) => b.rating - a.rating)} columns={[
            { key: 'name', header: 'Employee', render: (r) => <span className="flex items-center gap-3"><Avatar name={r.name} size="sm" /><span className="font-bold text-ink">{r.name}</span></span> },
            { key: 'rating', header: 'Rating', render: (r) => <span className="font-bold text-ink">★ {r.rating}</span> },
            { key: 'jobsCompleted', header: 'Jobs done' },
            { key: 'hoursThisWeek', header: 'Hours (week)' },
            { key: 'utilisation', header: 'Utilisation', render: (r) => <span className="flex w-28 items-center gap-2"><ProgressBar value={r.hoursThisWeek} max={40} label="Utilisation" /><span className="text-xs">{Math.round((r.hoursThisWeek / 40) * 100)}%</span></span> },
          ]} />
        </Card>
        <Card title="Jobs by status">
          <ul className="grid gap-3">
            {byStatus.map(([status, count]) => (
              <li key={status} className="flex items-center justify-between text-sm">
                <span className="text-muted">{formatStatus(status)}</span>
                <span className="rounded-full bg-surface-sunken px-2.5 py-0.5 font-bold text-ink">{count}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}
