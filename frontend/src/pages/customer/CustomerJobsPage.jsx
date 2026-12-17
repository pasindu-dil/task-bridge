import { Link, useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import { customerJobPostings } from '@/features/jobs/data/mockJobs'
import { categories } from '@/features/services/data/mockServices'
import { formatPrice, formatShortDate } from '@/lib/format'

const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))

export default function CustomerJobsPage() {
  const { user } = useOutletContext()
  const jobs = customerJobPostings(user.id)

  return (
    <>
      <PageHeader
        title="Job posts"
        description="Describe a job once and receive quotations from relevant organizations."
        actions={<Button to="/customer/jobs/new" icon="plus">Post a job</Button>}
      />
      {jobs.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {jobs.map((job) => {
            const category = categoryBySlug[job.category]
            const pending = job.proposals.filter((p) => p.status === 'submitted').length
            return (
              <Link key={job.id} to={`/customer/jobs/${job.id}`} className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl text-lg text-ink/50" style={{ background: category?.color }} aria-hidden="true">{category?.icon}</span>
                  <StatusBadge status={job.status} />
                </div>
                <h2 className="mt-4 font-bold text-ink group-hover:text-brand-600">{job.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-subtle">{job.description}</p>
                <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-subtle">
                  <div className="flex items-center gap-1.5"><Icon name="calendar" size={14} /> {formatShortDate(job.date)}</div>
                  <div className="flex items-center gap-1.5"><Icon name="pin" size={14} /> {job.city}</div>
                  <div className="flex items-center gap-1.5"><Icon name="wallet" size={14} /> {formatPrice(job.budget)}</div>
                  <div className="flex items-center gap-1.5"><Icon name="users" size={14} /> {job.employeesRequired} workers</div>
                </dl>
                <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
                  {job.status === 'open'
                    ? <span className="font-bold text-ink">{job.proposals.length} proposals {pending > 0 && <span className="ml-1 rounded-full bg-danger-500 px-1.5 text-[10px] text-white">{pending} new</span>}</span>
                    : <span className="text-subtle">Awarded to <strong className="text-ink">{job.awardedTo}</strong></span>}
                  <Icon name="chevronRight" size={16} />
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <EmptyState icon="briefcase" title="No job posts yet" description="Post a job to get quotes from verified organizations." action={<Button to="/customer/jobs/new">Post a job</Button>} />
      )}
    </>
  )
}
