import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { organizations } from '@/features/organizations/data/mockOrganizations'
import { categories, districts } from '@/features/services/data/mockServices'

const TIPS = [
  'Mention the size of the area (rooms, sq ft, floors).',
  'Add photos so organizations can quote accurately.',
  'A realistic budget gets more and better proposals.',
  'Flexible dates help providers fit you into their schedule.',
]

export default function PostJobPage() {
  const { user, notify } = useOutletContext()
  const navigate = useNavigate()
  const [category, setCategory] = useState('deep-cleaning')
  const [district, setDistrict] = useState(user.district)
  const [files, setFiles] = useState([])

  // Automated matching preview: verified orgs offering this category in this district.
  const matching = organizations.filter((o) => o.status === 'verified' && o.categories.includes(category) && o.areas.includes(district))

  const handleSubmit = (event) => {
    event.preventDefault()
    notify(`Job posted — ${matching.length} matching organizations notified`)
    navigate('/customer/jobs/12')
  }

  return (
    <>
      <PageHeader back={{ to: '/customer/jobs', label: 'Job posts' }} title="Post a job" description="Organizations that match your category and location will send you quotations." />

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="grid content-start gap-6">
          <Card title="What do you need done?">
            <div className="grid gap-4">
              <Field label="Job title" required><input required placeholder="e.g. Clean 3-bedroom house after renovation" className={inputClass} /></Field>
              <Field label="Category" required>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
                  {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Description" required hint="Be specific — it helps organizations quote accurately.">
                <textarea required className={`${textareaClass} min-h-36`} placeholder="Describe the work, size of the area, any materials or equipment needed…" />
              </Field>
              <div>
                <p className="mb-1.5 text-xs font-extrabold text-ink">Photos & documents</p>
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-line-strong p-6 text-center transition hover:border-brand-400 hover:bg-brand-50">
                  <span className="grid size-10 place-items-center rounded-full bg-surface-sunken text-brand-600"><Icon name="upload" /></span>
                  <span className="text-sm font-bold text-ink">Click to upload</span>
                  <span className="text-xs text-subtle">JPG, PNG or PDF, up to 5 files</span>
                  <input type="file" multiple accept=".pdf,image/*" className="sr-only" onChange={(e) => setFiles([...e.target.files].map((f) => f.name))} />
                </label>
                {files.length > 0 && <p className="mt-2 text-xs text-muted">{files.join(', ')}</p>}
              </div>
            </div>
          </Card>

          <Card title="Where and when?">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Address" required className="sm:col-span-2"><input required defaultValue="24/3 Galle Road" className={inputClass} /></Field>
              <Field label="City" required><input required defaultValue={user.city} className={inputClass} /></Field>
              <Field label="District" required>
                <select value={district} onChange={(e) => setDistrict(e.target.value)} className={selectClass}>{districts.map((d) => <option key={d}>{d}</option>)}</select>
              </Field>
              <Field label="Required date" required><input type="date" required min="2026-12-18" defaultValue="2026-12-22" className={inputClass} /></Field>
              <Field label="Start time" required><input type="time" required defaultValue="08:00" className={inputClass} /></Field>
            </div>
          </Card>

          <Card title="Budget">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Budget (Rs.)" hint="Optional, but recommended."><input type="number" min="0" step="500" placeholder="15000" className={inputClass} /></Field>
              <Field label="Workers required"><input type="number" min="1" max="20" defaultValue="2" className={inputClass} /></Field>
            </div>
          </Card>
        </div>

        <aside className="grid content-start gap-6 xl:sticky xl:top-24 xl:self-start">
          <Card title="Who will see this?">
            <p className="text-sm text-muted"><strong className="text-ink">{matching.length} verified organizations</strong> offer this service in {district}.</p>
            <ul className="mt-3 grid gap-2">
              {matching.slice(0, 4).map((o) => (
                <li key={o.id} className="flex items-center justify-between text-sm"><span className="font-bold text-ink">{o.name}</span><span className="text-xs text-subtle">★ {o.rating}</span></li>
              ))}
              {!matching.length && <li className="text-xs text-warning-600">No exact matches — your job will be shown to nearby districts.</li>}
            </ul>
            <Button type="submit" size="lg" className="mt-5 w-full">Publish job</Button>
          </Card>
          <Card title="Tips for better quotes">
            <ul className="grid gap-2.5">
              {TIPS.map((tip) => <li key={tip} className="flex gap-2 text-sm text-muted"><span className="mt-0.5 text-brand-500"><Icon name="check" size={15} /></span>{tip}</li>)}
            </ul>
          </Card>
        </aside>
      </form>
    </>
  )
}
