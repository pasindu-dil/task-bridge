import Badge from '@/components/ui/Badge'
import { formatStatus } from '@/lib/format'

// Every status value used in the schema ENUMs, mapped to a badge tone.
const statusTones = {
  // jobs / bookings
  open: 'info', pending: 'warning', accepted: 'info', assigned: 'violet', in_progress: 'info',
  completed: 'brand', invoiced: 'violet', paid: 'brand', closed: 'neutral',
  cancelled: 'neutral', disputed: 'danger', rejected: 'danger',
  // proposals
  submitted: 'warning', withdrawn: 'neutral',
  // organizations / users
  verified: 'brand', active: 'brand', inactive: 'neutral', suspended: 'danger', on_leave: 'warning',
  // leave, documents
  approved: 'brand',
  // invoices / payments
  issued: 'warning', partially_paid: 'info', successful: 'brand', failed: 'danger', refunded: 'neutral',
  // disputes / attendance
  investigating: 'info', resolved: 'brand', present: 'brand', late: 'warning', absent: 'danger',
}

export default function StatusBadge({ status }) {
  return <Badge tone={statusTones[status] ?? 'neutral'} dot>{formatStatus(status)}</Badge>
}
