// import Brand from '@/components/layout/Brand'
import Icon from '@/components/ui/Icon'

const points = [
  'Verified organizations with checked business documents',
  'Compare quotes, ratings and availability side by side',
  'Track every job from booking to payment',
]

/** Split-screen frame for sign-in and registration pages. */
export default function AuthLayout({ title, subtitle, wide = false, children }) {
  return (
    <div className="grid min-h-screen bg-surface lg:grid-cols-[1fr_minmax(420px,40%)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        {/* <Brand /> */}
        <div className={`mx-auto flex w-full flex-1 flex-col justify-center py-10 ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
        <p className="text-center text-xs text-faint">© 2026 TaskBridge · Connecting people, work and opportunity.</p>
      </div>

      <aside className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-end">
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-brand-500/20 blur-2xl" />
        <div className="absolute top-1/3 -left-20 size-72 rounded-full border border-white/10" />
        <div className="relative">
          <span className="text-xs font-extrabold tracking-widest text-brand-light uppercase">Service marketplace & workforce platform</span>
          <h2 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight">The right person for every task.</h2>
          <ul className="mt-8 grid gap-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-on-navy-muted">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500 text-white"><Icon name="check" size={14} /></span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5">
            {/* <div className="flex gap-1 text-star">{[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="star" size={14} filled />)}</div> */}
            <p className="mt-3 text-sm leading-relaxed">“I posted a job on Monday, compared three quotes and the house was spotless by Wednesday.”</p>
            <p className="mt-3 text-xs font-bold text-on-navy-muted">Tharindu J. · Colombo 09</p>
          </div>
        </div>
      </aside>
    </div>
  )
}