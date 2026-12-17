import Brand from '@/components/layout/Brand'

const links = ['Privacy', 'Terms', 'Support']

export default function Footer() {
  return (
    <footer className="px-[18px] sm:px-7">
      <div className="mx-auto flex h-[150px] max-w-[1184px] flex-col items-center justify-center gap-3.5 border-t border-line sm:h-[130px] sm:flex-row sm:justify-between sm:gap-0">
        <Brand small />
        <p className="text-[11px] text-faint">Connecting people, work and opportunity.</p>
        <div className="flex gap-[22px]">
          {links.map((label) => (
            <a key={label} href="#" className="text-[11px] text-muted hover:text-brand-600">{label}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
