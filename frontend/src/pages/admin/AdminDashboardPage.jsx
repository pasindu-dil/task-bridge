import { Link } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import BarChart from '@/components/ui/BarChart'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import { disputes, monthlyBookings, platformCategories, platformStats } from '@/features/admin/data/mockAdmin'
import { organizations } from '@/features/organizations/data/mockOrganizations'
import { formatPrice, formatShortDate } from '@/lib/format'

export default function AdminDashboardPage() {
  const pendingOrgs = organizations.filter((o) => o.status === 'pending')
  const openDisputes = disputes.filter((d) => d.status !== 'resolved')
  const activeCategories = platformCategories.filter((c) => c.active)
  const maxServices = Math.max(...activeCategories.map((c) => c.services))

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Platform overview · December 2026</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Admin dashboard</h1>
        </div>
        <Button variant="secondary" icon="download">Platform report</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Transaction volume (Dec)" value={formatPrice(platformStats.gmvThisMonth)} trend={platformStats.gmvTrend} hint="vs Nov" icon="wallet" />
        <StatCard label="Registered users" value={platformStats.users.toLocaleString()} hint={`${platformStats.customers.toLocaleString()} customers`} icon="users" tone="info" />
        <StatCard label="Organizations" value={platformStats.organizations} hint={`${pendingOrgs.length} awaiting verification`} icon="building" tone="violet" />
        <StatCard label="Open disputes" value={openDisputes.length} hint={`${openDisputes.filter((d) => d.priority === 'high').length} high priority`} icon="alert" tone="danger" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_400px]">
        <div className="grid content-start gap-6">
          <Card title="Bookings per month" description={`${platformStats.bookingsThisMonth.toLocaleString()} this month · ${platformStats.activeJobs} jobs active right now`}>
            <BarChart data={monthlyBookings} format={(v) => `${v.toLocaleString()} bookings`} />
          </Card>
          <Card title="Services by category">
            <ul className="grid gap-4">
              {activeCategories.map((c) => (
                <li key={c.id}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-bold text-ink">{c.name}</span><span className="text-subtle">{c.services} services · {c.organizations} orgs</span></div>
                  <ProgressBar value={c.services} max={maxServices} label={c.name} />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="Verification queue" action={<Link to="/admin/organizations" className="text-xs font-bold text-brand-600">View all</Link>} padded={false}>
            <ul className="divide-y divide-line">
              {pendingOrgs.map((o) => (
                <li key={o.id}>
                  <Link to={`/admin/organizations/${o.id}`} className="flex items-center gap-3 px-5 py-3.5 hover:bg-surface-muted">
                    <Avatar name={o.name} size="sm" square />
                    <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink">{o.name}</p><p className="text-xs text-subtle">{o.district} · {o.regNo}</p></div>
                    <span className="text-xs font-bold text-brand-600">Review</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Recent disputes" action={<Link to="/admin/disputes" className="text-xs font-bold text-brand-600">View all</Link>} padded={false}>
            <ul className="divide-y divide-line">
              {openDisputes.slice(0, 4).map((d) => (
                <li key={d.id} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-ink">{d.subject}</p>
                    <StatusBadge status={d.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-subtle">{d.id} · {d.customer} vs {d.organization} · {formatShortDate(d.opened)}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}
