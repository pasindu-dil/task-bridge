import { useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Dialog from '@/components/ui/Dialog'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import Timeline from '@/components/ui/Timeline'
import { getJobPosting } from '@/features/jobs/data/mockJobs'
import { buildLifecycle } from '@/features/jobs/lib/lifecycle'
import { categories } from '@/features/services/data/mockServices'
import { formatPrice, formatShortDate, formatTime } from '@/lib/format'

export default function JobPostingDetailPage() {
  const { jobId } = useParams()
  const job = getJobPosting(jobId)
  if (!job) return <EmptyState icon="briefcase" title="Job post not found" action={<Button to="/customer/jobs">Back to job posts</Button>} />
  return <JobPostingDetail key={job.id} job={job} />
}

function JobPostingDetail({ job }) {
  const { notify } = useOutletContext()
  const [proposals, setProposals] = useState(job.proposals)
  const [status, setStatus] = useState(job.status)
  const [selected, setSelected] = useState(null)

  const lowest = Math.min(...proposals.map((p) => p.price))
  const topRated = Math.max(...proposals.map((p) => p.rating))
  const category = categories.find((c) => c.slug === job.category)

  const accept = () => {
    setProposals(proposals.map((p) => ({ ...p, status: p.id === selected.id ? 'accepted' : 'rejected' })))
    setStatus('accepted')
    notify(`${selected.organization} hired — they'll assign a team shortly`)
    setSelected(null)
  }

  return (
    <>
      <PageHeader
        back={{ to: '/customer/jobs', label: 'Job posts' }}
        title={job.title}
        meta={<StatusBadge status={status} />}
        description={`${job.ref} · ${category?.name} · posted ${formatShortDate(job.createdAt)}`}
        actions={status === 'open' && <Button variant="danger-outline" onClick={() => { setStatus('cancelled'); notify('Job post cancelled') }}>Cancel job</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="grid content-start gap-6">
          <Card
            title={`Proposals (${proposals.length})`}
            description={status === 'open' ? 'Compare quotations and hire one organization.' : 'You hired an organization for this job.'}
            padded={false}
          >
            {proposals.length ? (
              <ul className="divide-y divide-line">
                {[...proposals].sort((a, b) => a.price - b.price).map((p) => (
                  <li key={p.id} className={`p-5 ${p.status === 'rejected' ? 'opacity-55' : ''}`}>
                    <div className="flex flex-wrap items-start gap-4">
                      <Avatar name={p.organization} size="lg" square />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link to={`/organizations/${p.organizationId}`} className="font-bold text-ink hover:text-brand-600">{p.organization}</Link>
                          {p.verified ? <Badge tone="brand"><Icon name="shield" size={11} /> Verified</Badge> : <Badge tone="warning">Not verified</Badge>}
                          {p.price === lowest && proposals.length > 1 && <Badge tone="info">Lowest price</Badge>}
                          {p.rating === topRated && proposals.length > 1 && <Badge tone="violet">Top rated</Badge>}
                        </div>
                        <p className="mt-1 text-xs text-subtle">★ {p.rating} ({p.reviews} reviews) · Submitted {formatShortDate(p.submittedAt)}</p>
                        {p.message && <p className="mt-3 text-sm text-muted">“{p.message}”</p>}
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-extrabold text-ink">{formatPrice(p.price)}</p>
                        <p className="text-xs text-subtle">~{p.durationHrs} hrs</p>
                        <div className="mt-3">
                          {p.status === 'submitted' && status === 'open' && <Button size="sm" onClick={() => setSelected(p)}>Hire</Button>}
                          {p.status !== 'submitted' && <StatusBadge status={p.status} />}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <EmptyState icon="inbox" title="Waiting for proposals" description="Matching organizations have been notified. Most jobs get their first quote within a few hours." />}
          </Card>
        </div>

        <div className="grid content-start gap-6">
          <Card title="Job details">
            <p className="text-sm leading-relaxed text-muted">{job.description}</p>
            <dl className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center gap-3 text-muted"><Icon name="calendar" size={16} /> {formatShortDate(job.date)}, {formatTime(job.time)}</div>
              <div className="flex items-center gap-3 text-muted"><Icon name="pin" size={16} /> {job.address}, {job.city}</div>
              <div className="flex items-center gap-3 text-muted"><Icon name="wallet" size={16} /> Budget {formatPrice(job.budget)}</div>
              <div className="flex items-center gap-3 text-muted"><Icon name="users" size={16} /> {job.employeesRequired} workers required</div>
            </dl>
            {job.attachments.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {job.attachments.map((file) => <span key={file} className="inline-flex items-center gap-1.5 rounded-lg bg-surface-sunken px-2.5 py-1.5 text-xs font-bold text-muted"><Icon name="file" size={13} /> {file}</span>)}
              </div>
            )}
          </Card>
          <Card title="Progress"><Timeline items={buildLifecycle(status, 'posting')} /></Card>
        </div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Hire this organization?"
        description="Other proposals will be declined automatically."
        size="sm"
        footer={<><Button variant="secondary" onClick={() => setSelected(null)}>Cancel</Button><Button onClick={accept}>Confirm & hire</Button></>}
      >
        {selected && (
          <div className="flex items-center gap-3 rounded-xl bg-surface-muted p-4">
            <Avatar name={selected.organization} square />
            <div className="flex-1"><p className="font-bold text-ink">{selected.organization}</p><p className="text-xs text-subtle">~{selected.durationHrs} hrs</p></div>
            <p className="text-lg font-extrabold text-ink">{formatPrice(selected.price)}</p>
          </div>
        )}
      </Dialog>
    </>
  )
}
