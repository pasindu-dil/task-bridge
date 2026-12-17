import { useState } from 'react'
import { Link } from 'react-router'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { categories, districts } from '@/features/services/data/mockServices'
import AuthLayout from './AuthLayout'

const STEPS = ['Organization', 'Services & areas', 'Manager account', 'Documents']

const REQUIRED_DOCUMENTS = [
  { key: 'br', label: 'Business registration certificate', hint: 'PDF or image, max 5 MB' },
  { key: 'nic', label: 'Owner / director NIC (front & back)', hint: 'PDF or image' },
  { key: 'address', label: 'Proof of business address', hint: 'Utility bill or lease, last 3 months' },
]

function Stepper({ step }) {
  return (
    <ol className="mb-8 grid grid-cols-4 gap-2">
      {STEPS.map((label, index) => (
        <li key={label}>
          <span className={`block h-1.5 rounded-full ${index <= step ? 'bg-brand-500' : 'bg-line'}`} />
          <span className={`mt-2 block text-[11px] font-bold ${index === step ? 'text-ink' : 'text-faint'}`}>
            <span className="hidden sm:inline">{index + 1}. </span>{label}
          </span>
        </li>
      ))}
    </ol>
  )
}

function CheckChip({ label, checked, onChange }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-bold transition ${checked ? 'border-brand-500 bg-brand-50 text-brand-600' : 'border-line text-muted hover:border-brand-400'}`}>
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-brand-500" />
      {label}
    </label>
  )
}

export default function RegisterOrganizationPage() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState(['deep-cleaning'])
  const [areas, setAreas] = useState(['Colombo'])
  const [files, setFiles] = useState({})

  const toggle = (list, setList, value) => setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (step < STEPS.length - 1) setStep(step + 1)
    else setSubmitted(true)
  }

  if (submitted) {
    return (
      <AuthLayout title="Application submitted" subtitle="Thanks! Our team will review your documents within 2 working days.">
        <div className="rounded-2xl border border-line bg-surface-muted p-6">
          <ol className="grid gap-4">
            {[
              ['check', 'Application received', 'Reference ORG-2026-0187'],
              ['eye', 'Document verification', 'An administrator checks your registration documents'],
              ['shield', 'Verified badge', 'Your profile goes live and you can receive jobs'],
            ].map(([icon, title, text], i) => (
              <li key={title} className="flex gap-3">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-brand-500 text-white' : 'bg-surface text-subtle'}`}><Icon name={icon} size={17} /></span>
                <span>
                  <span className="block text-sm font-bold text-ink">{title}</span>
                  <span className="text-xs text-subtle">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-6 flex gap-2">
          <Button to="/org" className="flex-1">Go to dashboard</Button>
          <Button to="/" variant="secondary">Back to home</Button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout wide title="Register your organization" subtitle="Join the marketplace and manage your team, jobs and payments in one place.">
      <Stepper step={step} />

      <form className="grid gap-4" onSubmit={handleSubmit}>
        {step === 0 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Organization name" required><input required placeholder="e.g. CleanPro Services" className={inputClass} /></Field>
              <Field label="Business registration no." required><input required placeholder="PV 00123456" className={inputClass} /></Field>
              <Field label="Business email" required><input type="email" required className={inputClass} /></Field>
              <Field label="Business phone" required><input type="tel" required placeholder="+94 11 XXX XXXX" className={inputClass} /></Field>
            </div>
            <Field label="Business address" required><input required className={inputClass} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City" required><input required className={inputClass} /></Field>
              <Field label="District" required>
                <select required className={selectClass} defaultValue="">
                  <option value="" disabled>Select district</option>
                  {districts.map((d) => <option key={d}>{d}</option>)}
                </select>
              </Field>
            </div>
            <Field label="About your organization" hint="Shown on your public profile."><textarea className={textareaClass} /></Field>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <p className="mb-2 text-xs font-extrabold text-ink">Service categories <span className="text-danger-500">*</span></p>
              <div className="grid gap-2 sm:grid-cols-3">
                {categories.map((c) => (
                  <CheckChip key={c.slug} label={c.name} checked={selectedCategories.includes(c.slug)} onChange={() => toggle(selectedCategories, setSelectedCategories, c.slug)} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-extrabold text-ink">Operating districts <span className="text-danger-500">*</span></p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {districts.map((d) => <CheckChip key={d} label={d} checked={areas.includes(d)} onChange={() => toggle(areas, setAreas, d)} />)}
              </div>
            </div>
            <Field label="Number of employees"><input type="number" min="1" defaultValue="5" className={inputClass} /></Field>
            <p className="rounded-lg bg-info-50 p-3 text-xs text-info-600">You can add individual services, packages and pricing from your dashboard after verification.</p>
          </>
        )}

        {step === 2 && (
          <>
            <Field label="Manager full name" required><input required autoComplete="name" className={inputClass} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email address" required hint="You'll sign in with this."><input type="email" required autoComplete="email" className={inputClass} /></Field>
              <Field label="Mobile number" required><input type="tel" required className={inputClass} /></Field>
              <Field label="Password" required><input type="password" required minLength={8} autoComplete="new-password" className={inputClass} /></Field>
              <Field label="Confirm password" required><input type="password" required minLength={8} autoComplete="new-password" className={inputClass} /></Field>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            {REQUIRED_DOCUMENTS.map((doc) => (
              <label key={doc.key} className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed p-4 transition ${files[doc.key] ? 'border-brand-400 bg-brand-50' : 'border-line-strong hover:border-brand-400'}`}>
                <span className={`grid size-11 shrink-0 place-items-center rounded-lg ${files[doc.key] ? 'bg-brand-500 text-white' : 'bg-surface-sunken text-subtle'}`}>
                  <Icon name={files[doc.key] ? 'check' : 'upload'} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink">{doc.label}</span>
                  <span className="block truncate text-xs text-subtle">{files[doc.key] ?? doc.hint}</span>
                </span>
                <span className="text-xs font-bold text-brand-600">{files[doc.key] ? 'Replace' : 'Upload'}</span>
                <input type="file" accept=".pdf,image/*" className="sr-only" onChange={(e) => setFiles({ ...files, [doc.key]: e.target.files[0]?.name })} />
              </label>
            ))}
            <label className="flex cursor-pointer items-start gap-2 text-sm text-muted">
              <input type="checkbox" required className="mt-0.5 size-4 accent-brand-500" />
              I confirm these documents are genuine and agree to TaskBridge's provider terms.
            </label>
          </>
        )}

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-5">
          {step > 0
            ? <Button variant="ghost" icon="chevronLeft" onClick={() => setStep(step - 1)}>Back</Button>
            : <Link to="/login" className="text-sm font-bold text-muted hover:text-ink">Already registered? Sign in</Link>}
          <Button type="submit" iconRight={step < STEPS.length - 1 ? 'arrow' : undefined}>
            {step < STEPS.length - 1 ? 'Continue' : 'Submit for verification'}
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}
