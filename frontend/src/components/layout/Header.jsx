import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Brand from '@/components/layout/Brand'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'

// Hash links point at sections of the home page.
const navLinks = [
  { to: '/services', label: 'Find a service' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#business', label: 'For organizations' },
]

const linkClass = 'text-sm font-[650] text-nav hover:text-brand-500'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative mx-auto flex h-[72px] max-w-[1240px] items-center justify-between border-b border-line/75 px-[18px] sm:px-7 lg:h-[82px]">
      <Brand aria-label="TaskBridge home" />

      {/* Dropdown panel below lg, inline row from lg up. */}
      <nav
        aria-label="Main navigation"
        className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-[18px] top-16 z-20 flex-col items-start gap-4 rounded-xl border border-line bg-surface p-[18px] shadow-card lg:static lg:flex lg:flex-row lg:items-center lg:gap-[34px] lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
      >
        {navLinks.map((link) => link.to
          ? <NavLink key={link.to} to={link.to} onClick={closeMenu} className={({ isActive }) => `${linkClass} ${isActive ? 'text-brand-500' : ''}`}>{link.label}</NavLink>
          : <a key={link.href} href={link.href} onClick={closeMenu} className={linkClass}>{link.label}</a>
        )}
      </nav>

      <div className="flex items-center gap-3">
        <Link to="/login" className="px-2 py-2.5 font-bold text-ink hover:text-brand-600">Sign in</Link>
        <Button to="/register" size="lg" className="max-sm:hidden">Get started</Button>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-[42px] cursor-pointer place-items-center rounded-lg bg-surface-sunken text-ink lg:hidden"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
