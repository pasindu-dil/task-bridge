const palette = ['bg-tint-mint', 'bg-tint-sky', 'bg-tint-sun', 'bg-tint-leaf', 'bg-tint-lilac']
const sizes = { sm: 'size-8 text-[10px]', md: 'size-10 text-xs', lg: 'size-14 text-base', xl: 'size-20 text-xl' }

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
const pick = (name) => palette[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % palette.length]

/** Initials avatar with a stable tint per name. */
export default function Avatar({ name, size = 'md', square = false }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center font-extrabold text-ink/70 ${square ? 'rounded-xl' : 'rounded-full'} ${sizes[size]} ${pick(name)}`}
    >
      {initials(name)}
    </span>
  )
}
