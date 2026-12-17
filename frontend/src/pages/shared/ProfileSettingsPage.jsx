import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import { inputClass } from '@/components/ui/styles'
import { ROLES } from '@/features/auth/data/demoUsers'

const PREFERENCES = [
  ['status', 'Job and booking status changes', true],
  ['proposals', 'New proposals and quotes', true],
  ['payments', 'Invoices and payment receipts', true],
  ['sms', 'SMS alerts for same-day jobs', false],
  ['marketing', 'Tips and offers from TaskBridge', false],
]

/** Personal profile, password and notification preferences — shared by every role. */
export default function ProfileSettingsPage() {
  const { role, user, notify } = useOutletContext()
  const [prefs, setPrefs] = useState(Object.fromEntries(PREFERENCES.map(([key, , on]) => [key, on])))
  const save = (message) => (event) => { event.preventDefault(); notify(message) }

  return (
    <>
      <PageHeader title="Profile & settings" description="Manage your personal details, password and notifications." />
      <div className="grid max-w-5xl gap-6">
        <Card title="Personal details">
          <form onSubmit={save('Profile updated')} className="grid gap-5">
            <div className="flex items-center gap-4">
              <Avatar name={user.name} size="xl" />
              <div>
                <p className="font-bold text-ink">{user.name}</p>
                <p className="text-sm text-subtle">{ROLES[role].label}{user.organization ? ` · ${user.organization}` : ''}</p>
                <Button size="sm" variant="secondary" icon="upload" className="mt-2">Change photo</Button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name"><input defaultValue={user.name} className={inputClass} /></Field>
              <Field label="Email address"><input type="email" defaultValue={user.email} className={inputClass} /></Field>
              <Field label="Mobile number"><input defaultValue={user.phone} className={inputClass} /></Field>
              {user.city && <Field label="City"><input defaultValue={user.city} className={inputClass} /></Field>}
            </div>
            <div className="flex justify-end"><Button type="submit">Save changes</Button></div>
          </form>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Password">
            <form onSubmit={save('Password changed')} className="grid gap-4">
              <Field label="Current password"><input type="password" required autoComplete="current-password" className={inputClass} /></Field>
              <Field label="New password" hint="At least 8 characters."><input type="password" required minLength={8} autoComplete="new-password" className={inputClass} /></Field>
              <Field label="Confirm new password"><input type="password" required minLength={8} autoComplete="new-password" className={inputClass} /></Field>
              <div className="flex justify-end"><Button type="submit" variant="secondary">Update password</Button></div>
            </form>
          </Card>

          <Card title="Notifications">
            <ul className="grid gap-4">
              {PREFERENCES.map(([key, label]) => (
                <li key={key} className="flex items-center justify-between gap-4">
                  <span className="text-sm text-ink">{label}</span>
                  <button type="button" role="switch" aria-checked={prefs[key]} aria-label={label} onClick={() => setPrefs({ ...prefs, [key]: !prefs[key] })}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition ${prefs[key] ? 'bg-brand-500' : 'bg-line-strong'}`}>
                    <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${prefs[key] ? 'left-5.5' : 'left-0.5'}`} />
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card title="Danger zone">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">Deactivate your account. Active jobs and unpaid invoices must be settled first.</p>
            <Button variant="danger-outline">Deactivate account</Button>
          </div>
        </Card>
      </div>
    </>
  )
}
