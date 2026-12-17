import { kickerClass } from '@/components/ui/styles'

/** Kicker + h2 used by the home page sections; `action` sits on the right (hidden on phones). */
export default function SectionHeading({ kicker, title, action, centered = false }) {
  return (
    <div className={centered ? 'mb-10 text-center' : 'mb-7 flex items-end justify-between gap-4'}>
      <div>
        <span className={`${kickerClass} text-brand-600`}>{kicker}</span>
        <h2 className="mt-[7px] text-[28px] font-extrabold tracking-[-1.4px] text-ink sm:text-[34px]">{title}</h2>
      </div>
      {action && <div className="max-sm:hidden">{action}</div>}
    </div>
  )
}
