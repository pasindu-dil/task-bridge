import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-28 text-center">
      <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase">Error 404</span>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for doesn't exist or has moved.</p>
      <Link to="/" className="mt-8 rounded-lg bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-600">
        Back to home
      </Link>
    </section>
  )
}
