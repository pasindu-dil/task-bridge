import SectionHeading from './SectionHeading'

const steps = [
  ['01', 'Tell us what you need', 'Post a job or search for an exact service in minutes.'],
  ['02', 'Compare your options', 'Review profiles, prices, availability and verified reviews.'],
  ['03', 'Book and track', 'Confirm your booking, track progress and pay securely.'],
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-surface-muted px-[18px] py-14 sm:px-7 sm:pb-[82px] sm:pt-[72px]">
      <SectionHeading centered kicker="Simple & secure" title="Get it done in three easy steps" />
      <div className="mx-auto grid max-w-[1040px] sm:grid-cols-3">
        {steps.map(([number, title, copy]) => (
          <article key={number} className="border-b border-line-strong px-5 py-7 text-center last:border-0 sm:min-h-[170px] sm:border-b-0 sm:border-r sm:px-[42px] sm:py-2">
            <span className="mx-auto mb-4 grid size-[52px] place-items-center rounded-full border border-line-strong bg-surface text-xs font-black text-brand-500 shadow-card">{number}</span>
            <h3 className="text-base font-bold text-ink">{title}</h3>
            <p className="mx-auto mt-2 max-w-[250px] text-xs leading-[1.7] text-subtle">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
