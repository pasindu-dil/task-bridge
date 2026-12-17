import { Link } from 'react-router'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Icon from '@/components/ui/Icon'
import { findOrganizationByName } from '@/features/organizations/data/mockOrganizations'
import { formatPrice } from '@/lib/format'

export default function ServiceDetailsModal({ service, onClose, onRequest }) {
  const organization = findOrganizationByName(service.company)

  return (
    <Dialog
      open
      onClose={onClose}
      size="sm"
      title={service.name}
      description={
        <>
          {organization
            ? <Link to={`/organizations/${organization.id}`} className="font-bold text-brand-600 hover:underline">{service.company}</Link>
            : service.company}
          {' · '}{service.location}
        </>
      }
      footer={<Button size="lg" className="w-full" onClick={() => onRequest(service)}>Book this service</Button>}
    >
      {service.tag && (
        <span className="mb-3 inline-flex rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-600">{service.tag}</span>
      )}
      <dl className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-line p-3">
          <dt className="text-xs text-faint">Rating</dt>
          <dd className="mt-1 flex items-center gap-1.5 text-base font-bold text-ink">
            <span className="text-rating"><Icon name="star" size={14} filled /></span> {service.rating.toFixed(1)}
            <span className="text-xs font-normal text-faint">({service.reviews})</span>
          </dd>
        </div>
        <div className="rounded-xl border border-line p-3">
          <dt className="text-xs text-faint">Starting from</dt>
          <dd className="mt-1 text-base font-bold text-ink">{formatPrice(service.price)}</dd>
        </div>
      </dl>
    </Dialog>
  )
}
