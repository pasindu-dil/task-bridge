import { useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Timeline from '@/components/ui/Timeline'
import DisputeDialog from '@/features/bookings/components/DisputeDialog'
import ReviewDialog from '@/features/bookings/components/ReviewDialog'
import { getBooking } from '@/features/bookings/data/mockBookings'
import PaymentDialog from '@/features/finance/components/PaymentDialog'
import { invoices, TAX_RATE } from '@/features/finance/data/mockFinance'
import { buildLifecycle } from '@/features/jobs/lib/lifecycle'
import { findOrganizationByName } from '@/features/organizations/data/mockOrganizations'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

export default function BookingDetailPage() {
  const { bookingId } = useParams()
  const booking = getBooking(bookingId)
  if (!booking) {
    return <EmptyState icon="calendar" title="Booking not found" action={<Button to="/customer/bookings">Back to bookings</Button>} />
  }
  return <BookingDetail key={booking.id} booking={booking} />
}

function BookingDetail({ booking }) {
  const { notify } = useOutletContext()
  const [status, setStatus] = useState(booking.status)
  const [reviewed, setReviewed] = useState(Boolean(booking.reviewed))
  const [dialog, setDialog] = useState(null) // 'pay' | 'review' | 'dispute'

  const org = findOrganizationByName(booking.organization)
  const invoice = invoices.find((i) => i.ref === booking.ref) ?? {
    number: 'INV-2026-0160', service: booking.service, organization: booking.organization,
    subtotal: booking.price, tax: Math.round(booking.price * TAX_RATE), total: booking.price + Math.round(booking.price * TAX_RATE),
  }
  const canCancel = ['pending', 'accepted'].includes(status)
  const canReview = ['paid', 'closed'].includes(status) && !reviewed
  const close = () => setDialog(null)

  return (
    <>
      <PageHeader
        back={{ to: '/customer/bookings', label: 'My bookings' }}
        title={booking.service}
        meta={<StatusBadge status={status} />}
        description={`${booking.ref} · booked on ${formatShortDate(booking.createdAt)}`}
        actions={(
          <>
            {canCancel && <Button variant="danger-outline" onClick={() => { setStatus('cancelled'); notify('Booking cancelled') }}>Cancel booking</Button>}
            {!['cancelled', 'pending'].includes(status) && <Button variant="secondary" icon="alert" onClick={() => setDialog('dispute')}>Report a problem</Button>}
            {status === 'invoiced' && <Button icon="wallet" onClick={() => setDialog('pay')}>Pay {formatPrice(invoice.total)}</Button>}
            {canReview && <Button icon="star" onClick={() => setDialog('review')}>Leave a review</Button>}
          </>
        )}
      />

      {status === 'in_progress' && (
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-info-500/20 bg-info-50 p-4">
          <span className="grid size-10 place-items-center rounded-full bg-info-500 text-white"><Icon name="zap" size={18} /></span>
          <p className="flex-1 text-sm text-info-600"><strong>Work is in progress.</strong> When the team finishes, confirm completion so the invoice can be generated.</p>
          <Button onClick={() => { setStatus('invoiced'); notify('Completion confirmed — invoice generated') }}>Confirm completion</Button>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="grid content-start gap-6">
          <Card title="Service details">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3"><Icon name="calendar" /><div><dt className="text-xs text-subtle">Date & time</dt><dd className="text-sm font-bold text-ink">{formatShortDate(booking.date)}, {formatTime(booking.start)} – {formatTime(booking.end)}</dd></div></div>
              <div className="flex gap-3"><Icon name="pin" /><div><dt className="text-xs text-subtle">Address</dt><dd className="text-sm font-bold text-ink">{booking.address}, {booking.city}</dd></div></div>
              <div className="flex gap-3"><Icon name="building" /><div><dt className="text-xs text-subtle">Provider</dt><dd className="text-sm font-bold text-ink">{org ? <Link to={`/organizations/${org.id}`} className="text-brand-600 hover:underline">{booking.organization}</Link> : booking.organization}</dd></div></div>
              <div className="flex gap-3"><Icon name="tag" /><div><dt className="text-xs text-subtle">Agreed price</dt><dd className="text-sm font-bold text-ink">{formatPrice(booking.price)}</dd></div></div>
            </dl>
            {booking.requirements && (
              <div className="mt-5 rounded-xl bg-surface-muted p-4">
                <p className="text-xs font-extrabold text-ink">Special requirements</p>
                <p className="mt-1 text-sm text-muted">{booking.requirements}</p>
              </div>
            )}
          </Card>

          <Card title="Assigned team" description="Employees allocated by the organization">
            {booking.team.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {booking.team.map((name) => (
                  <li key={name} className="flex items-center gap-3 rounded-xl border border-line p-3">
                    <Avatar name={name} />
                    <div><p className="text-sm font-bold text-ink">{name}</p><p className="text-xs text-subtle">{booking.organization}</p></div>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-subtle">The team will appear here once the organization assigns employees.</p>}
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="Progress">
            <Timeline items={buildLifecycle(status)} />
          </Card>
          <Card title="Payment">
            <dl className="grid gap-2 text-sm">
              <div className="flex justify-between"><dt className="text-subtle">Service</dt><dd className="text-ink">{formatPrice(invoice.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-subtle">VAT (18%)</dt><dd className="text-ink">{formatPrice(invoice.tax)}</dd></div>
              <div className="flex justify-between border-t border-line pt-2 text-base"><dt className="font-extrabold text-ink">Total</dt><dd className="font-extrabold text-ink">{formatPrice(invoice.total)}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-subtle">
              {['paid', 'closed'].includes(status) ? `Paid · ${invoice.number}` : status === 'invoiced' ? `Invoice ${invoice.number} is ready for payment.` : 'An invoice is generated automatically when the job is completed.'}
            </p>
          </Card>
        </div>
      </div>

      <PaymentDialog open={dialog === 'pay'} invoice={invoice} onClose={close} onPaid={() => { close(); setStatus('paid'); notify('Payment successful — thank you!') }} />
      <ReviewDialog open={dialog === 'review'} organization={booking.organization} onClose={close} onSubmit={() => { close(); setReviewed(true); setStatus('closed'); notify('Thanks for your review!') }} />
      <DisputeDialog open={dialog === 'dispute'} jobRef={booking.ref} onClose={close} onSubmit={() => { close(); notify('Report submitted. Support will contact you within 24 hours.') }} />
    </>
  )
}
