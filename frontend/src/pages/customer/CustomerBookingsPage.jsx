import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import PageHeader from '@/components/ui/PageHeader'
import Tabs from '@/components/ui/Tabs'
import JobSummaryRow from '@/features/bookings/components/JobSummaryRow'
import { customerBookings } from '@/features/bookings/data/mockBookings'

const GROUPS = {
  active: ['pending', 'accepted', 'assigned', 'in_progress', 'completed', 'invoiced'],
  past: ['paid', 'closed'],
  cancelled: ['cancelled', 'rejected', 'disputed'],
}

export default function CustomerBookingsPage() {
  const { user } = useOutletContext()
  const [tab, setTab] = useState('active')
  const bookings = customerBookings(user.id)
  const visible = bookings.filter((b) => GROUPS[tab].includes(b.status)).sort((a, b) => (tab === 'active' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)))

  return (
    <>
      <PageHeader title="My bookings" description="Direct bookings with service organizations." actions={<Button to="/services" icon="plus">New booking</Button>} />
      <Card padded={false}>
        <Tabs
          className="px-3"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'active', label: 'Upcoming & active', count: bookings.filter((b) => GROUPS.active.includes(b.status)).length },
            { value: 'past', label: 'Completed', count: bookings.filter((b) => GROUPS.past.includes(b.status)).length },
            { value: 'cancelled', label: 'Cancelled', count: bookings.filter((b) => GROUPS.cancelled.includes(b.status)).length },
          ]}
        />
        <div className="p-2">
          {visible.length
            ? visible.map((b) => <JobSummaryRow key={b.id} job={b} to={`/customer/bookings/${b.id}`} subtitle={`${b.organization} · ${b.ref}`} />)
            : <EmptyState icon="calendar" title="Nothing here yet" description="Bookings you make will appear in this list." />}
        </div>
      </Card>
    </>
  )
}
