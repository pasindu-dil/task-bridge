import Icon from '@/components/ui/Icon'
import { kickerClass } from '@/components/ui/styles'

const reviewers = [
  ['AK', 'bg-tint-sun'],
  ['NM', 'bg-tint-mint'],
  ['SR', 'bg-tint-sky'],
]

const fieldClass = 'flex min-w-0 items-center gap-[11px] px-3.5 py-2'
const fieldLabelClass = 'mb-[3px] text-[11px] font-extrabold text-ink'
const fieldInputClass = 'w-full border-0 bg-transparent text-[13px] text-ink outline-none placeholder:text-placeholder'
const floatingCardClass = 'absolute z-4 rounded-xl border border-line bg-surface shadow-card'

export default function HeroSection({ search, location, onSearchChange, onLocationChange, onSearch }) {
  return (
    <section className="relative mx-auto grid max-w-[1240px] items-center overflow-hidden px-[18px] pb-6 pt-[38px] sm:px-7 sm:pb-[54px] sm:pt-11 lg:min-h-[590px] lg:grid-cols-[51%_49%] lg:pt-[72px]">
      <div className="relative z-2 text-center lg:text-left">
        <div className={`${kickerClass} rounded-[30px] border border-brand-200 bg-brand-50 px-3 py-2 text-brand-600`}>
          <Icon name="spark" size={17} /> Trusted local professionals
        </div>
        <h1 className="mx-auto mb-[18px] mt-5 max-w-[590px] text-[46px] font-extrabold leading-[1.02] tracking-[-2.8px] text-ink sm:text-[clamp(48px,5.2vw,72px)] sm:tracking-[-4px] lg:mx-0">
          The right person for every{' '}
          <span className="relative text-brand-500 after:absolute after:-right-1 after:bottom-0.5 after:left-0.5 after:-z-1 after:h-2 after:-rotate-1 after:bg-brand-300">task.</span>
        </h1>
        <p className="mx-auto max-w-[520px] text-[15px] leading-[1.75] text-muted sm:text-[17px] lg:mx-0">
          Discover verified service organizations, compare quotes and get the job done—without the hassle.
        </p>

        <form onSubmit={onSearch} className="mx-auto mt-[34px] grid w-full max-w-[610px] grid-cols-[1fr_64px] items-center rounded-xl border border-line-strong bg-surface p-2 text-left shadow-panel sm:min-h-[82px] sm:grid-cols-[1.35fr_1fr_82px] lg:mx-0">
          <label className={fieldClass}>
            <span className="inline-flex text-faint"><Icon name="search" /></span>
            <span className="flex min-w-0 flex-col">
              <small className={fieldLabelClass}>What do you need?</small>
              <input value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Try “home cleaning”" className={fieldInputClass} />
            </span>
          </label>
          <label className={`${fieldClass} border-l border-line max-sm:hidden`}>
            <span className="inline-flex text-faint"><Icon name="pin" /></span>
            <span className="flex min-w-0 flex-col">
              <small className={fieldLabelClass}>Location</small>
              <input value={location} onChange={(e) => onLocationChange(e.target.value)} placeholder="City or area" className={fieldInputClass} />
            </span>
          </label>
          <button type="submit" aria-label="Search services" className="flex h-[58px] cursor-pointer items-center justify-center rounded-[9px] bg-brand-500 text-white hover:bg-brand-600 sm:h-16">
            <Icon name="search" size={22} />
          </button>
        </form>

        <div className="mt-[42px] flex items-center justify-center gap-3 lg:justify-start">
          <div className="flex" aria-hidden="true">
            {reviewers.map(([initials, tint]) => (
              <span key={initials} className={`-ml-[7px] grid size-[34px] place-items-center rounded-full border-[3px] border-white text-[9px] font-extrabold text-nav first:ml-0 ${tint}`}>{initials}</span>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-0.5 text-star" aria-label="4.9 out of 5 stars">
              {[1, 2, 3, 4, 5].map((star) => <Icon key={star} name="star" size={14} filled />)}
              <strong className="ml-[5px] text-[13px] text-ink">4.9</strong>
            </div>
            <small className="text-[11px] text-subtle">from 2,000+ customer reviews</small>
          </div>
        </div>
      </div>

      {/* Decorative booking preview. */}
      <div
        aria-label="Service booking preview"
        className="relative -ml-[4%] mt-5 h-[400px] w-[108%] scale-92 rounded-[48%_48%_38%_38%] bg-[radial-gradient(circle_at_58%_48%,var(--color-brand-200)_0,var(--color-brand-50)_42%,transparent_43%),linear-gradient(145deg,transparent_40%,var(--color-surface-muted)_40%)] sm:mx-auto sm:h-[470px] sm:w-full sm:max-w-[600px] sm:scale-100 lg:mt-0 lg:max-w-none"
      >
        <div className="absolute left-[46px] top-[18px] size-[430px] rounded-full border border-brand-200" />
        <div className="absolute left-[96px] top-[68px] size-[330px] rounded-full border border-brand-200" />

        <div className="absolute left-1/2 top-[30px] z-3 w-[330px] -translate-x-1/2 rotate-1 overflow-hidden rounded-[18px] border border-line bg-surface shadow-panel sm:left-[115px] sm:translate-x-0">
          <div className="flex h-[78px] items-start justify-between px-[18px] py-[17px]">
            <div>
              <small className="text-[9px] text-faint">Upcoming service</small>
              <h3 className="mt-1 text-[15px] font-bold text-ink">Deep Home Cleaning</h3>
            </div>
            <span className="rounded-full bg-brand-100 px-2 py-[5px] text-[8px] font-extrabold text-brand-600">Confirmed</span>
          </div>
          <div className="relative h-[150px] overflow-hidden bg-brand-100">
            <span className="absolute -left-[30px] top-[52px] h-[18px] w-[180%] -rotate-20 bg-white/85" />
            <span className="absolute -top-5 left-[190px] h-[180%] w-4 rotate-28 bg-white/85" />
            <span className="absolute -left-[30px] top-[105px] z-1 h-1.5 w-[180%] rotate-12 bg-brand-300/60" />
            <span className="absolute -top-5 left-20 z-1 h-[180%] w-1.5 -rotate-20 bg-brand-300/60" />
            <span className="absolute left-[138px] top-[66px] z-2 grid size-[38px] place-items-center rounded-[50%_50%_50%_8%] border-[5px] border-white bg-brand-500 text-white shadow-brand">
              <Icon name="pin" size={18} />
            </span>
            <span className="absolute bottom-4 right-[30px] z-2 grid size-12 place-items-center rounded-full border-[3px] border-white bg-tint-sky text-[11px] font-extrabold text-nav">CP</span>
          </div>
          <div className="px-[18px] pb-4 pt-3.5 text-subtle">
            <div className="flex items-center gap-2.5">
              <Icon name="calendar" />
              <span className="flex flex-col"><small className="text-[8px]">Date & time</small><strong className="text-[10px] text-ink">Sat, 24 Aug · 9:30 AM</strong></span>
            </div>
            <div className="mt-3 flex items-center gap-2.5 border-t border-line pt-3">
              <span className="grid size-[34px] place-items-center rounded-lg bg-brand-200 text-[9px] font-extrabold text-brand-600">CP</span>
              <span className="flex flex-col"><small className="text-[8px]">Service provider</small><strong className="text-[10px] text-ink">CleanPro Services</strong></span>
              <span className="ml-auto flex items-center gap-[3px] rounded-[10px] bg-brand-50 px-[7px] py-[5px] text-[8px] font-extrabold text-brand-600">
                <Icon name="check" size={13} /> Verified
              </span>
            </div>
          </div>
        </div>

        <div className={`${floatingCardClass} bottom-[66px] left-0 flex items-center gap-2 px-[13px] py-2.5 sm:left-9`}>
          <span className="grid size-[30px] place-items-center rounded-full bg-brand-500 text-white"><Icon name="check" /></span>
          <span className="flex flex-col"><strong className="text-[11px] text-ink">Verified pros</strong><small className="text-[8px] text-faint">Background checked</small></span>
        </div>
        <div className={`${floatingCardClass} -right-1 top-[118px] flex h-[62px] w-[145px] items-center gap-2 px-2.5 py-2 sm:right-2`}>
          <strong className="text-[23px] text-brand-500">30%</strong>
          <span className="flex flex-col text-[8px] text-subtle"><small>Average savings</small><small>with quotes</small></span>
        </div>
      </div>
    </section>
  )
}
