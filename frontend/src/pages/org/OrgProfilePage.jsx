import { useOutletContext } from 'react-router'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { getOrganization } from '@/features/organizations/data/mockOrganizations'
import { categories, districts } from '@/features/services/data/mockServices'

const DOCUMENTS = [
  { type: 'Business registration certificate', file: 'BR_CleanPro_2019.pdf', status: 'approved', date: '12 Jun 2019' },
  { type: 'Owner NIC (front & back)', file: 'NIC_Ruwan.pdf', status: 'approved', date: '12 Jun 2019' },
  { type: 'Public liability insurance', file: 'Insurance_2026.pdf', status: 'pending', date: '10 Dec 2026' },
]

export default function OrgProfilePage() {
  const { user, notify } = useOutletContext()
  const org = getOrganization(user.organizationId)

  return (
    <>
      <PageHeader
        title="Organization profile"
        description="This information appears on your public profile."
        meta={<Badge tone="brand"><Icon name="shield" size={12} /> Verified</Badge>}
        actions={<Button to={`/organizations/${org.id}`} variant="secondary" icon="eye">View public profile</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <form className="grid content-start gap-6" onSubmit={(e) => { e.preventDefault(); notify('Profile saved') }}>
          <Card title="Business details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Organization name"><input defaultValue={org.name} className={inputClass} /></Field>
              <Field label="Registration no." hint="Contact support to change."><input defaultValue={org.regNo} disabled className={inputClass} /></Field>
              <Field label="Email"><input type="email" defaultValue={org.email} className={inputClass} /></Field>
              <Field label="Phone"><input defaultValue={org.phone} className={inputClass} /></Field>
              <Field label="City"><input defaultValue={org.city} className={inputClass} /></Field>
              <Field label="District"><select defaultValue={org.district} className={selectClass}>{districts.map((d) => <option key={d}>{d}</option>)}</select></Field>
              <Field label="About" className="sm:col-span-2"><textarea defaultValue={org.description} className={textareaClass} /></Field>
            </div>
          </Card>
          <Card title="Services & coverage">
            <p className="mb-2 text-xs font-extrabold text-ink">Categories</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <label key={c.slug} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-muted has-checked:border-brand-500 has-checked:bg-brand-50 has-checked:text-brand-600">
                  <input type="checkbox" defaultChecked={org.categories.includes(c.slug)} className="size-4 accent-brand-500" /> {c.name}
                </label>
              ))}
            </div>
            <p className="mt-5 mb-2 text-xs font-extrabold text-ink">Operating districts</p>
            <div className="flex flex-wrap gap-2">
              {[...districts, 'Kalutara'].map((d) => (
                <label key={d} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-muted has-checked:border-brand-500 has-checked:bg-brand-50 has-checked:text-brand-600">
                  <input type="checkbox" defaultChecked={org.areas.includes(d)} className="size-4 accent-brand-500" /> {d}
                </label>
              ))}
            </div>
          </Card>
          <div className="flex justify-end"><Button type="submit" size="lg">Save changes</Button></div>
        </form>

        <div className="grid content-start gap-6">
          <Card title="Verification">
            <div className="flex items-center gap-3 rounded-xl bg-brand-50 p-4">
              <span className="grid size-10 place-items-center rounded-full bg-brand-500 text-white"><Icon name="shield" size={18} /></span>
              <div><p className="text-sm font-bold text-ink">Verified provider</p><p className="text-xs text-subtle">Approved by TaskBridge on 14 Jun 2019</p></div>
            </div>
          </Card>
          <Card title="Documents" action={<Button size="sm" variant="secondary" icon="upload">Upload</Button>} padded={false}>
            <ul className="divide-y divide-line">
              {DOCUMENTS.map((d) => (
                <li key={d.file} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="grid size-9 place-items-center rounded-lg bg-surface-sunken text-subtle"><Icon name="file" size={17} /></span>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink">{d.type}</p><p className="truncate text-xs text-subtle">{d.file} · {d.date}</p></div>
                  <StatusBadge status={d.status} />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}
