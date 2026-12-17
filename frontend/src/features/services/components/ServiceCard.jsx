import Icon from '@/components/ui/Icon'
import { formatPrice } from '@/lib/format'

// service.color -> background tint of the card's illustration.
const tints = {
  mint: 'from-tint-mint',
  blue: 'from-tint-sky',
  yellow: 'from-tint-sun',
}

export default function ServiceCard({ service, onView }) {
  return (
    <article className="overflow-hidden rounded-[14px] border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:shadow-card">
      <div className={`relative h-[210px] overflow-hidden bg-linear-145 to-surface-muted ${tints[service.color] ?? tints.mint}`}>
        <span className="absolute left-3.5 top-3.5 z-2 rounded-full bg-surface px-[9px] py-[7px] text-[10px] font-extrabold text-ink">{service.tag}</span>
        <div className="absolute bottom-[-5%] left-[15%] h-[72%] w-[70%] rounded-[55%_55%_8%_8%] border border-white/80 bg-white/60" aria-hidden="true">
          <span className="absolute bottom-[12%] left-[12%] h-[48%] w-[35%] rounded-t-full border-8 border-b-0 border-brand-600/25" />
          <span className="absolute bottom-[16%] right-[18%] size-11 rotate-35 rounded-[50%_50%_8%_50%] border-8 border-brand-600/55" />
        </div>
        <button
          type="button"
          aria-label={`View ${service.name}`}
          onClick={() => onView(service)}
          className="absolute bottom-3.5 right-3.5 z-2 size-[38px] cursor-pointer rounded-full bg-surface text-ink hover:bg-brand-500 hover:text-white"
        >
          ↗
        </button>
      </div>
      <div className="p-[17px]">
        <div className="flex items-center gap-[5px] text-[11px] text-faint">
          <span className="flex items-center gap-[3px] font-extrabold text-rating"><Icon name="star" size={13} filled /> {service.rating.toFixed(1)}</span>
          <span>({service.reviews})</span>
        </div>
        <h3 className="mb-1 mt-2 text-base font-bold text-ink">{service.name}</h3>
        <p className="text-xs text-subtle">{service.company}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-[13px]">
          <span className="flex items-center gap-1 text-[11px] text-faint"><Icon name="pin" size={15} /> {service.location}</span>
          <strong className="text-xs text-ink">From {formatPrice(service.price)}</strong>
        </div>
      </div>
    </article>
  )
}
