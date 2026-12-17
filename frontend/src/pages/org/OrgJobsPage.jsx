import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { organizationBookings } from '@/features/bookings/data/mockBookings'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

const GROUPS = {
  scheduled: ['accepted', 'assigned'],
  in_progress: ['in_progress'],
  completed: ['completed', 'invoiced'],
  closed: ['paid', 'closed', 'cancelled', 'rejected'],
}

export default function OrgJobsPage() {
  const { user } = useOutletContext()
  const navigate = useNavigate()
  const [tab, setTab] = useState('scheduled')
  const [query, setQuery] = useState('')
  const jobs = organizationBookings(user.organizationId).filter((j) => j.status !== 'pending')

  const rows = jobs
    .filter((j) => GROUPS[tab].includes(j.status))
    .filter((j) => !query || `${j.ref} ${j.service} ${j.customer}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <>
      <PageHeader title="Jobs" description="Accepted bookings and awarded job posts. Assign employees and move jobs through their lifecycle." />
      <Card padded={false}>
        <div className="flex flex-wrap items-end justify-between gap-3 px-3 pt-2">
          <Tabs
            value={tab}
            onChange={setTab}
            className="border-b-0"
            tabs={Object.entries({ scheduled: 'Scheduled', in_progress: 'In progress', completed: 'To invoice', closed: 'Closed' }).map(([value, label]) => ({
              value, label, count: jobs.filter((j) => GROUPS[value].includes(j.status)).length,
            }))}
          />
          <SearchInput value={query} onChange={setQuery} placeholder="Search ref, service, customer" className="mb-2 w-full sm:w-72" />
        </div>
        <div className="border-t border-line">
          <DataTable
            rows={rows}
            onRowClick={(row) => navigate(`/org/jobs/${row.id}`)}
            empty="No jobs in this stage."
            columns={[
              { key: 'ref', header: 'Job', render: (r) => <><span className="block font-bold text-ink">{r.service}</span><span className="text-xs text-faint">{r.ref}</span></> },
              { key: 'customer', header: 'Customer', render: (r) => <><span className="block text-ink">{r.customer}</span><span className="text-xs text-subtle">{r.city}</span></> },
              { key: 'date', header: 'When', render: (r) => <><span className="block text-ink">{formatShortDate(r.date)}</span><span className="text-xs text-subtle">{formatTime(r.start)}</span></> },
              {
                key: 'team', header: 'Team', render: (r) => r.team.length
                  ? <span className="flex -space-x-2">{r.team.map((n) => <span key={n} title={n} className="rounded-full ring-2 ring-surface"><Avatar name={n} size="sm" /></span>)}</span>
                  : <span className="text-xs font-bold text-warning-600">Not assigned</span>,
              },
              { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
              { key: 'price', header: 'Value', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.price)}</span> },
            ]}
          />
        </div>
      </Card>
    </>
  )
}
