import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Dialog from '@/components/ui/Dialog'
import EmptyState from '@/components/ui/EmptyState'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { inputClass, textareaClass } from '@/components/ui/styles'
import { organizationBookings } from '@/features/bookings/data/mockBookings'
import { jobPostings } from '@/features/jobs/data/mockJobs'
import { getOrganization } from '@/features/organizations/data/mockOrganizations'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

export default function OrgRequestsPage() {
  const { user, notify } = useOutletContext()
  const org = getOrganization(user.organizationId)
  const [tab, setTab] = useState('bookings')
  const [bookings, setBookings] = useState(organizationBookings(org.id).filter((b) => b.status === 'pending'))
  const [quoting, setQuoting] = useState(null)
  const [quoted, setQuoted] = useState(() => jobPostings.filter((j) => j.proposals.some((p) => p.organizationId === org.id)).map((j) => j.id))

  // Automated matching: open postings in our categories and operating districts.
  const matchingJobs = jobPostings.filter((j) => j.status === 'open' && org.categories.includes(j.category) && org.areas.includes(j.district))
  const toQuote = matchingJobs.filter((j) => !quoted.includes(j.id))
  const sent = jobPostings.flatMap((j) => j.proposals.filter((p) => p.organizationId === org.id).map((p) => ({ ...p, job: j })))

  const respond = (booking, accept) => {
    setBookings(bookings.filter((b) => b.id !== booking.id))
    notify(accept ? `${booking.ref} accepted — assign a team from Jobs` : `${booking.ref} declined`)
  }

  return (
    <>
      <PageHeader title="Requests & quotes" description="Direct booking requests and customer job posts that match your services and areas." />

      <Card padded={false}>
        <Tabs
          className="px-3"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'bookings', label: 'Booking requests', count: bookings.length },
            { value: 'postings', label: 'Matching job posts', count: toQuote.length },
            { value: 'sent', label: 'Sent proposals', count: quoted.length },
          ]}
        />

        {tab === 'bookings' && (
          bookings.length ? (
            <ul className="divide-y divide-line">
              {bookings.map((b) => (
                <li key={b.id} className="flex flex-wrap items-start gap-4 p-5">
                  <Avatar name={b.customer} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><p className="font-bold text-ink">{b.service}</p><span className="text-xs text-faint">{b.ref}</span></div>
                    <p className="text-sm text-muted">{b.customer} · {b.address}, {b.city}</p>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-subtle">
                      <span className="inline-flex items-center gap-1"><Icon name="calendar" size={13} /> {formatShortDate(b.date)}, {formatTime(b.start)}–{formatTime(b.end)}</span>
                      <span className="inline-flex items-center gap-1"><Icon name="clock" size={13} /> Requested {formatShortDate(b.createdAt)}</span>
                    </p>
                    {b.requirements && <p className="mt-2 rounded-lg bg-surface-muted p-2.5 text-xs text-muted">“{b.requirements}”</p>}
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="text-lg font-extrabold text-ink">{formatPrice(b.price)}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="danger-outline" onClick={() => respond(b, false)}>Decline</Button>
                      <Button size="sm" icon="check" onClick={() => respond(b, true)}>Accept</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : <EmptyState icon="inbox" title="All caught up" description="New booking requests will appear here." />
        )}

        {tab === 'postings' && (
          toQuote.length ? (
            <ul className="divide-y divide-line">
              {toQuote.map((j) => (
                <li key={j.id} className="flex flex-wrap items-start gap-4 p-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-ink">{j.title}</p>
                      <Badge tone="info">{j.proposals.length} quotes so far</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted">{j.description}</p>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-subtle">
                      <span className="inline-flex items-center gap-1"><Icon name="pin" size={13} /> {j.city}, {j.district}</span>
                      <span className="inline-flex items-center gap-1"><Icon name="calendar" size={13} /> {formatShortDate(j.date)}, {formatTime(j.time)}</span>
                      <span className="inline-flex items-center gap-1"><Icon name="users" size={13} /> {j.employeesRequired} workers</span>
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="text-xs text-subtle">Budget <strong className="text-lg text-ink">{formatPrice(j.budget)}</strong></span>
                    <Button size="sm" icon="file" onClick={() => setQuoting(j)}>Send proposal</Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : <EmptyState icon="briefcase" title="No new matching jobs" description="We'll notify you when customers post jobs in your categories and districts." />
        )}

        {tab === 'sent' && (
          <ul className="divide-y divide-line">
            {sent.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-4 p-5">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-ink">{p.job.title}</p>
                  <p className="text-xs text-subtle">{p.job.ref} · {p.job.customer} · sent {formatShortDate(p.submittedAt)}</p>
                </div>
                <span className="text-sm font-bold text-ink">{formatPrice(p.price)}</span>
                <StatusBadge status={p.status} />
              </li>
            ))}
            {quoted.filter((id) => !sent.some((p) => p.job.id === id)).map((id) => {
              const j = jobPostings.find((x) => x.id === id)
              return (
                <li key={id} className="flex flex-wrap items-center gap-4 p-5">
                  <div className="min-w-0 flex-1"><p className="font-bold text-ink">{j.title}</p><p className="text-xs text-subtle">{j.ref} · {j.customer} · sent just now</p></div>
                  <StatusBadge status="submitted" />
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <Dialog
        open={Boolean(quoting)}
        onClose={() => setQuoting(null)}
        title="Send a proposal"
        description={quoting ? `${quoting.title} · budget ${formatPrice(quoting.budget)}` : ''}
        footer={<><Button variant="secondary" onClick={() => setQuoting(null)}>Cancel</Button><Button type="submit" form="proposal-form">Send proposal</Button></>}
      >
        <form
          id="proposal-form"
          className="grid gap-4"
          onSubmit={(e) => { e.preventDefault(); setQuoted([...quoted, quoting.id]); notify('Proposal sent to the customer'); setQuoting(null) }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your price (Rs.)" required><input type="number" required min="0" step="100" defaultValue={quoting?.budget} className={inputClass} /></Field>
            <Field label="Estimated duration (hrs)" required><input type="number" required min="0.5" step="0.5" defaultValue="6" className={inputClass} /></Field>
          </div>
          <Field label="Message to the customer" hint="What's included, team size, equipment…"><textarea className={textareaClass} /></Field>
        </form>
      </Dialog>
    </>
  )
}
