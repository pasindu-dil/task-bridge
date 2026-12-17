import { useParams } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import ProgressBar from '@/components/ui/ProgressBar'
import { getOrganization, organizationReviews } from '@/features/organizations/data/mockOrganizations'
import { categories, services } from '@/features/services/data/mockServices'
import { formatDate, formatPrice } from '@/lib/format'

const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? slug

function Stars({ value, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5 text-star" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= Math.round(value) ? '' : 'opacity-30'}><Icon name="star" size={size} filled /></span>)}
    </span>
  )
}

export default function OrganizationProfilePage() {
  const { orgId } = useParams()
  const org = getOrganization(orgId)

  if (!org) {
    return (
      <div className="mx-auto max-w-xl py-20">
        <EmptyState icon="building" title="Organization not found" description="It may have been removed or the link is incorrect." action={<Button to="/services">Browse services</Button>} />
      </div>
    )
  }

  const orgServices = services.filter((s) => s.company === org.name)
  const reviews = organizationReviews.filter((r) => r.organizationId === org.id)
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({ stars, count: reviews.filter((r) => r.rating === stars).length }))

  return (
    <div className="bg-surface-muted pb-16">
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-7">
          <div className="flex flex-wrap items-start gap-5">
            <Avatar name={org.name} size="xl" square />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-ink">{org.name}</h1>
                {org.status === 'verified' && <Badge tone="brand"><Icon name="shield" size={12} /> Verified</Badge>}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1"><Stars value={org.rating} /> <strong className="text-ink">{org.rating}</strong> ({org.reviews} reviews)</span>
                <span className="inline-flex items-center gap-1"><Icon name="pin" size={15} /> {org.city}, {org.district}</span>
                <span>Since {org.since}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">{org.categories.map((c) => <Badge key={c}>{categoryName(c)}</Badge>)}</div>
            </div>
            <div className="flex gap-2">
              <Button to="/customer/jobs/new" variant="secondary" icon="briefcase">Request a quote</Button>
              {orgServices[0] && <Button to={`/services/${orgServices[0].id}/book`} icon="calendar">Book now</Button>}
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[['Jobs completed', org.jobsCompleted.toLocaleString()], ['Team size', `${org.employees} employees`], ['Typical response', org.responseTime], ['Areas served', org.areas.join(', ')]].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-surface-muted p-4">
                <dt className="text-xs text-subtle">{label}</dt>
                <dd className="mt-1 text-sm font-extrabold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 pt-8 sm:px-7 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-6">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-extrabold text-ink">About</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{org.description}</p>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-extrabold text-ink">Services</h2>
            {orgServices.length ? (
              <ul className="mt-4 divide-y divide-line">
                {orgServices.map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-bold text-ink">{s.name}</p>
                      <p className="text-xs text-subtle">~{s.durationHrs} hrs · {s.location}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted">From <strong className="text-ink">{formatPrice(s.price)}</strong></span>
                      <Button size="sm" to={`/services/${s.id}/book`}>Book</Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-2 text-sm text-subtle">This organization accepts custom jobs. Post a job to get a quote.</p>}
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-extrabold text-ink">Reviews</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-[180px_1fr]">
              <div className="text-center sm:text-left">
                <strong className="text-5xl font-extrabold text-ink">{org.rating}</strong>
                <div className="mt-1"><Stars value={org.rating} size={16} /></div>
                <p className="mt-1 text-xs text-subtle">{org.reviews} reviews</p>
              </div>
              <div className="grid gap-2">
                {breakdown.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3 text-xs text-subtle">
                    <span className="w-3">{b.stars}</span>
                    <ProgressBar value={b.count} max={reviews.length || 1} tone="warning" label={`${b.stars} star reviews`} />
                    <span className="w-4 text-right">{b.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <ul className="mt-6 grid gap-5">
              {reviews.map((r) => (
                <li key={r.id} className="border-t border-line pt-5">
                  <div className="flex items-center gap-3">
                    <Avatar name={r.customer} size="sm" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink">{r.customer}</p>
                      <p className="text-[11px] text-faint">{r.service} · {formatDate(r.date)}</p>
                    </div>
                    <Stars value={r.rating} size={13} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{r.comment}</p>
                </li>
              ))}
              {!reviews.length && <p className="text-sm text-subtle">No written reviews yet.</p>}
            </ul>
          </section>
        </div>

        <aside className="grid content-start gap-6">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-base font-extrabold text-ink">Contact</h2>
            <ul className="mt-4 grid gap-3 text-sm text-muted">
              <li className="flex items-center gap-3"><Icon name="phone" size={16} /> {org.phone}</li>
              <li className="flex items-center gap-3"><Icon name="mail" size={16} /> {org.email}</li>
              <li className="flex items-center gap-3"><Icon name="pin" size={16} /> {org.city}, {org.district}</li>
            </ul>
          </section>
          <section className="rounded-2xl bg-navy p-6 text-white">
            <Icon name="shield" size={26} />
            <h2 className="mt-3 text-base font-extrabold">Verified by TaskBridge</h2>
            <p className="mt-2 text-sm text-on-navy-muted">Business registration ({org.regNo}) and owner identity were checked by our team before this organization could accept jobs.</p>
          </section>
        </aside>
      </div>
    </div>
  )
}
