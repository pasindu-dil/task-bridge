import { Link } from 'react-router'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import { inputClass } from '@/components/ui/styles'
import AuthLayout from './AuthLayout'

export default function LoginPage() {
  const handleSubmit = (event) => {
    event.preventDefault()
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

      <p className="mt-8 text-center text-sm text-muted">
        New to TaskBridge? <Link to="/register" className="font-bold text-brand-600 hover:underline">Create an account</Link>
        {' · '}
        <Link to="/register/organization" className="font-bold text-brand-600 hover:underline">Register an organization</Link>
      </p>
    </AuthLayout>
  )
}