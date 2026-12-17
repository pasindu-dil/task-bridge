import { Link, useNavigate } from 'react-router'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import { inputClass, selectClass } from '@/components/ui/styles'
import { districts } from '@/features/services/data/mockServices'
import AuthLayout from './AuthLayout'

export default function RegisterPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/customer')
  }

  return (
    <AuthLayout title="Create your account" subtitle="Book trusted professionals and post jobs for quotes — free for customers.">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field label="Full name" required>
          <input required autoComplete="name" placeholder="e.g. Nimal Perera" className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email address" required>
            <input type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
          </Field>
          <Field label="Mobile number">
            <input type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" className={inputClass} />
          </Field>
        </div>
        <Field label="District" hint="Used to suggest organizations near you.">
          <select className={selectClass} defaultValue="">
            <option value="" disabled>Select your district</option>
            {districts.map((d) => <option key={d}>{d}</option>)}
          </select>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" required hint="At least 8 characters.">
            <input type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
          </Field>
          <Field label="Confirm password" required>
            <input type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
          </Field>
        </div>
        <label className="flex cursor-pointer items-start gap-2 text-sm text-muted">
          <input type="checkbox" required className="mt-0.5 size-4 accent-brand-500" />
          <span>I agree to the <a href="#" className="font-bold text-brand-600">Terms</a> and <a href="#" className="font-bold text-brand-600">Privacy Policy</a>.</span>
        </label>
        <Button type="submit" size="lg" className="w-full">Create account</Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account? <Link to="/login" className="font-bold text-brand-600 hover:underline">Sign in</Link>
      </p>
      <p className="mt-2 text-center text-sm text-muted">
        Offering services? <Link to="/register/organization" className="font-bold text-brand-600 hover:underline">Register your organization</Link>
      </p>
    </AuthLayout>
  )
}
