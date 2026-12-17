import { Link } from 'react-router'

const leaf = 'absolute h-6 w-[17px] rounded-[9px_9px_4px_9px]'

/** TaskBridge logo linking home. `small` is the footer size. */
export default function Brand({ small = false, className = '', ...props }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-[-0.6px] text-ink ${small ? 'text-[17px]' : 'text-lg sm:text-[21px]'} ${className}`}
      {...props}
    >
      <span className={`relative inline-block size-[34px] shrink-0 ${small ? 'scale-80' : 'max-sm:scale-90'}`} aria-hidden="true">
        <span className={`${leaf} left-0.5 top-0.5 -rotate-8 bg-brand-500`} />
        <span className={`${leaf} bottom-0.5 right-0.5 rotate-172 bg-brand-soft`} />
      </span>
      <span>Task<span className="text-brand-500">Bridge</span></span>
    </Link>
  )
}
