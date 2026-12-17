import Icon from '@/components/ui/Icon'
import { kickerClass } from '@/components/ui/styles'

const chartBars = [42, 58, 48, 76, 68, 88, 72, 94, 82, 100]

const metrics = [
  ['Active jobs', '24', '+8 this month'],
  ['Revenue', 'Rs. 482k', '+12.4%'],
  ['Team on duty', '16', '4 free today'],
]

export default function BusinessSection({ onRegister }) {
  return (
    <div className="px-[18px] sm:px-7">
      <section id="business" className="mx-auto my-12 grid max-w-[1184px] items-center overflow-hidden rounded-[20px] bg-navy px-[26px] py-[38px] text-white sm:my-[72px] sm:px-[54px] sm:py-12 lg:min-h-[330px] lg:grid-cols-[44%_56%]">
        <div>
          <span className={`${kickerClass} text-brand-light`}>For service organizations</span>
          <h2 className="mb-3 mt-2.5 max-w-[420px] text-[32px] font-extrabold leading-[1.12] tracking-[-1.5px] sm:text-[38px]">Grow your team. Manage every job.</h2>
          <p className="max-w-[430px] text-[13px] leading-[1.75] text-on-navy-muted">Join the marketplace and manage employees, shifts, assignments, invoices and payments in one place.</p>
          <button
            type="button"
            onClick={onRegister}
            className="mt-[22px] flex h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-white px-4 text-xs font-extrabold text-ink hover:bg-brand-50"
          >
            Register your organization <Icon name="arrow" />
          </button>
        </div>

        <div className="-mb-5 -mr-2 mt-7 h-[230px] -rotate-1 rounded-xl bg-white p-[22px] text-ink shadow-modal sm:-mr-5 sm:ml-[30%] sm:mt-[30px] sm:h-[260px] lg:my-0 lg:-mr-[100px] lg:ml-[22px]" aria-hidden="true">
          <div className="flex justify-between text-xs">
            <strong>Organization overview</strong><span className="text-[9px] text-faint">Monthly</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {metrics.map(([label, value, change]) => (
              <div key={label} className="flex min-h-[78px] flex-col rounded-lg border border-line px-1.5 py-2 sm:p-2.5">
                <small className="text-[8px] text-faint">{label}</small>
                <strong className="mb-0.5 mt-[5px] text-sm">{value}</strong>
                <span className="text-[8px] text-brand-500">{change}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-[100px] items-end gap-2 border-b border-line">
            {chartBars.map((height, index) => (
              <span key={index} className="flex-1 rounded-t bg-brand-soft nth-[3n]:bg-brand-500" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
