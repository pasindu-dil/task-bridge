import { useState } from 'react'
import { useOutletContext, useParams } from 'react-router'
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
import { textareaClass } from '@/components/ui/styles'
import { getOrganization, organizationDocuments } from '@/features/organizations/data/mockOrganizations'
import { categories } from '@/features/services/data/mockServices'

const DEFAULT_DOCS = [
  { id: 1, type: 'Business registration certificate', file: 'BR_certificate.pdf', size: '1.1 MB', status: 'approved' },
  { id: 2, type: 'Owner NIC (front & back)', file: 'NIC.pdf', size: '700 KB', status: 'approved' },
]

function Review({ org }) {
  const { notify } = useOutletContext()
  const [status, setStatus] = useState(org.status)
  const [docs, setDocs] = useState(organizationDocuments[org.id] ?? DEFAULT_DOCS)
  const [rejecting, setRejecting] = useState(false)
  const allApproved = docs.every((d) => d.status === 'approved')

  const setDoc = (id, docStatus) => setDocs(docs.map((d) => (d.id === id ? { ...d, status: docStatus } : d)))
  const decide = (next, message) => { setStatus(next); setRejecting(false); notify(message) }

  return (
    <>
      <PageHeader
        back={{ to: '/admin/organizations', label: 'Organizations' }}
        title={org.name}
        meta={<StatusBadge status={status} />}
        description={`${org.regNo} · applied ${org.since}`}
        actions={(
          <>
            {status === 'pending' && (
              <>
                <Button variant="danger-outline" onClick={() => setRejecting(true)}>Reject</Button>
                <Button icon="check" disabled={!allApproved} onClick={() => decide('verified', `${org.name} verified — manager notified`)}>Approve organization</Button>
              </>
            )}
            {status === 'verified' && <Button variant="danger-outline" onClick={() => decide('suspended', `${org.name} suspended`)}>Suspend</Button>}
            {status === 'suspended' && <Button onClick={() => decide('verified', `${org.name} reinstated`)}>Reinstate</Button>}
          </>
        )}
      />

      {status === 'pending' && !allApproved && (
        <p className="mb-6 flex items-center gap-2 rounded-xl bg-info-50 px-4 py-3 text-sm text-info-600">
          <Icon name="eye" size={16} /> Approve every document before verifying the organization.
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card title="Submitted documents" padded={false}>
          <ul className="divide-y divide-line">
            {docs.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <span className="grid size-11 place-items-center rounded-lg bg-surface-sunken text-subtle"><Icon name="file" /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-ink">{d.type}</p>
                  <p className="text-xs text-subtle">{d.file} · {d.size}</p>
                </div>
                <Button size="sm" variant="ghost" icon="eye">View</Button>
                {status === 'pending' ? (
                  <div className="flex gap-1.5">
                    <Button size="sm" variant={d.status === 'rejected' ? 'danger' : 'danger-outline'} onClick={() => setDoc(d.id, 'rejected')}>Reject</Button>
                    <Button size="sm" variant={d.status === 'approved' ? 'primary' : 'secondary'} icon="check" onClick={() => setDoc(d.id, 'approved')}>{d.status === 'approved' ? 'Approved' : 'Approve'}</Button>
                  </div>
                ) : <StatusBadge status={d.status} />}
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid content-start gap-6">
          <Card title="Organization">
            <div className="mb-4 flex items-center gap-3"><Avatar name={org.name} size="lg" square /><div><p className="font-bold text-ink">{org.name}</p><p className="text-xs text-subtle">{org.city}, {org.district}</p></div></div>
            <p className="text-sm text-muted">{org.description}</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted">
              <li className="flex items-center gap-3"><Icon name="mail" size={16} /> {org.email}</li>
              <li className="flex items-center gap-3"><Icon name="phone" size={16} /> {org.phone}</li>
              <li className="flex items-center gap-3"><Icon name="users" size={16} /> {org.employees} employees</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {org.categories.map((c) => <Badge key={c} tone="brand">{categories.find((x) => x.slug === c)?.name}</Badge>)}
              {org.areas.map((a) => <Badge key={a}>{a}</Badge>)}
            </div>
          </Card>
          <Card title="Checklist">
            <ul className="grid gap-2 text-sm">
              {[
                ['Registration number matches certificate', true],
                ['Owner NIC matches manager account', docs.some((d) => d.type.includes('NIC') && d.status === 'approved')],
                ['Business address verified', docs.every((d) => !d.type.includes('address') || d.status === 'approved')],
                ['No previous suspensions', true],
              ].map(([label, ok]) => (
                <li key={label} className={`flex items-center gap-2 ${ok ? 'text-ink' : 'text-faint'}`}>
                  <span className={`grid size-5 place-items-center rounded-full ${ok ? 'bg-brand-500 text-white' : 'bg-surface-sunken'}`}>{ok && <Icon name="check" size={12} />}</span>{label}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Dialog
        open={rejecting}
        onClose={() => setRejecting(false)}
        title="Reject application"
        description="The manager will receive this reason and can re-apply."
        footer={<><Button variant="secondary" onClick={() => setRejecting(false)}>Cancel</Button><Button variant="danger" type="submit" form="reject-form">Reject application</Button></>}
      >
        <form id="reject-form" onSubmit={(e) => { e.preventDefault(); decide('rejected', `${org.name} rejected`) }}>
          <Field label="Reason" required><textarea required className={textareaClass} placeholder="e.g. NIC scan is unreadable; please upload a clearer copy." /></Field>
        </form>
      </Dialog>
    </>
  )
}

export default function AdminOrganizationReviewPage() {
  const { orgId } = useParams()
  const org = getOrganization(orgId)
  if (!org) return <EmptyState icon="building" title="Organization not found" action={<Button to="/admin/organizations">Back</Button>} />
  return <Review key={org.id} org={org} />
}
