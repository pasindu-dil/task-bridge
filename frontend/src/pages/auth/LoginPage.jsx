import { Link, useNavigate } from 'react-router'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import { inputClass } from '@/components/ui/styles'
import { demoUsers, ROLES } from '@/features/auth/data/demoUsers'
import AuthLayout from './AuthLayout'

const roleIcons = { customer: 'user', org_manager: 'building', employee: 'briefcase', admin: 'shield' }

export default function LoginPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate(ROLES.customer.home) // Real auth will route by the account's role.
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage your bookings, jobs and team.">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field label="Email address">
          <input type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
        </Field>
        <Field label="Password">
          <input type="password" required autoComplete="current-password" placeholder="Your password" className={inputClass} />
        </Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-muted">
            <input type="checkbox" className="size-4 accent-brand-500" /> Remember me
          </label>
          <a href="#" className="font-bold text-brand-600 hover:underline">Forgot password?</a>
        </div>
        <Button type="submit" size="lg" className="w-full">Sign in</Button>
      </form>

      <div className="my-8 flex items-center gap-3 text-[11px] font-extrabold tracking-widest text-faint uppercase">
        <span className="h-px flex-1 bg-line" /> Demo access <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {Object.entries(ROLES).map(([role, info]) => (
          <button
            key={role}
            type="button"
            onClick={() => navigate(info.home)}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-line p-3 text-left transition hover:border-brand-400 hover:bg-brand-50"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-surface-sunken text-brand-600"><Icon name={roleIcons[role]} size={18} /></span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{info.label}</span>
              <span className="block truncate text-[11px] text-subtle">{demoUsers[role].name}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted">
        New to TaskBridge? <Link to="/register" className="font-bold text-brand-600 hover:underline">Create an account</Link>
        {' · '}
        <Link to="/register/organization" className="font-bold text-brand-600 hover:underline">Register an organization</Link>
      </p>
    </AuthLayout>
  )
}
