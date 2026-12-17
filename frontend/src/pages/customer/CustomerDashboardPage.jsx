import { Link, useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import JobSummaryRow from '@/features/bookings/components/JobSummaryRow'
import { customerBookings } from '@/features/bookings/data/mockBookings'
import { invoices } from '@/features/finance/data/mockFinance'
import { customerJobPostings } from '@/features/jobs/data/mockJobs'
import { formatDate, formatPrice } from '@/lib/format'

const ACTIVE = ['pending', 'accepted', 'assigned', 'in_progress', 'completed', 'invoiced']

export default function CustomerDashboardPage() {
  const { user } = useOutletContext()
  const bookings = customerBookings(user.id)
  const upcoming = bookings.filter((b) => ACTIVE.includes(b.status)).sort((a, b) => a.date.localeCompare(b.date))
  const jobs = customerJobPostings(user.id)
  const openJobs = jobs.filter((j) => j.status === 'open')
  const newProposals = openJobs.reduce((sum, j) => sum + j.proposals.filter((p) => p.status === 'submitted').length, 0)
  const unpaid = invoices.filter((i) => i.customerId === user.id && i.status !== 'paid')

  return (
    <>
      <div className="mb-6 overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm text-on-navy-muted">Good afternoon,</p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{user.name.split(' ')[0]} 👋</h1>
            <p className="mt-2 max-w-md text-sm text-on-navy-muted">You have {upcoming.length} active bookings and {newProposals} new proposals waiting for your decision.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/services" icon="search">Find a service</Button>
            <Link to="/customer/jobs/new" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-bold text-white hover:bg-white/10">Post a job</Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active bookings" value={upcoming.length} hint="Across all providers" icon="calendar" />
        <StatCard label="Open job posts" value={openJobs.length} hint={`${newProposals} proposals to review`} icon="briefcase" tone="info" />
        <StatCard label="Unpaid invoices" value={unpaid.length} hint={unpaid.length ? formatPrice(unpaid.reduce((s, i) => s + i.total, 0)) + ' due' : 'All settled'} icon="receipt" tone="warning" />
        <StatCard label="Completed jobs" value={bookings.filter((b) => ['paid', 'closed'].includes(b.status)).length} hint="Since March 2025" icon="check" tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card title="Upcoming & active" description="Bookings that still need something to happen" action={<Button to="/customer/bookings" variant="ghost" size="sm" iconRight="arrow">All bookings</Button>} padded={false}>
          <div className="p-2">
            {upcoming.length
              ? upcoming.map((b) => <JobSummaryRow key={b.id} job={b} to={`/customer/bookings/${b.id}`} subtitle={`${b.organization} · ${b.ref}`} />)
              : <EmptyState icon="calendar" title="No upcoming bookings" action={<Button to="/services">Book a service</Button>} />}
          </div>
        </Card>

        <div className="grid content-start gap-6">
          <Card title="Your job posts" action={<Button to="/customer/jobs" variant="ghost" size="sm">View all</Button>} padded={false}>
            <ul className="divide-y divide-line">
              {jobs.slice(0, 3).map((j) => (
                <li key={j.id}>
                  <Link to={`/customer/jobs/${j.id}`} className="block px-5 py-4 hover:bg-surface-muted">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-ink">{j.title}</p>
                      <StatusBadge status={j.status} />
                    </div>
                    <p className="mt-1 text-xs text-subtle">{j.proposals.length} proposals · Budget {formatPrice(j.budget)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Invoices due" padded={false}>
            {unpaid.length ? (
              <ul className="divide-y divide-line">
                {unpaid.map((i) => (
                  <li key={i.id} className="flex items-center justify-between gap-3 px-5 py-4">
                    <div>
                      <p className="text-sm font-bold text-ink">{i.organization}</p>
                      <p className="text-xs text-subtle">{i.number} · due {formatDate(i.due)}</p>
                    </div>
                    <Button size="sm" to="/customer/payments">Pay {formatPrice(i.total)}</Button>
                  </li>
                ))}
              </ul>
            ) : <p className="p-5 text-sm text-subtle">Nothing to pay right now.</p>}
          </Card>
        </div>
      </div>
    </>
  )
}
