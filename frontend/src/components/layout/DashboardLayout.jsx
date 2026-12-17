import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { navigation, roleBase } from '@/app/navigation'
import Brand from '@/components/layout/Brand'
import Avatar from '@/components/ui/Avatar'
import Icon from '@/components/ui/Icon'
import Toast from '@/components/ui/Toast'
import { demoUsers, ROLES } from '@/features/auth/data/demoUsers'

function Sidebar({ role, user, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Brand onClick={onNavigate} />
      </div>
      <div className="px-5 pb-3">
        <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-extrabold text-brand-600">{ROLES[role].label}</span>
        {user.organization && <p className="mt-2 truncate text-xs font-bold text-muted">{user.organization}</p>}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
        {navigation[role].map((group, index) => (
          <div key={group.title ?? index} className="mt-3 first:mt-1">
            {group.title && <p className="px-3 pb-1.5 text-[10px] font-extrabold tracking-widest text-faint uppercase">{group.title}</p>}
            <ul className="grid gap-0.5">
              {group.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-bold transition ${
                        isActive ? 'bg-brand-50 text-brand-600' : 'text-muted hover:bg-surface-muted hover:text-ink'
                      }`}
                  >
                    <Icon name={item.icon} size={18} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && <span className="rounded-full bg-danger-500 px-1.5 text-[10px] leading-4 text-white">{item.badge}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <Avatar name={user.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink">{user.name}</p>
            <p className="truncate text-[11px] text-subtle">{user.email}</p>
          </div>
          <Link to="/" title="Sign out" aria-label="Sign out" className="grid size-8 place-items-center rounded-lg text-subtle hover:bg-danger-50 hover:text-danger-600">
            <Icon name="logout" size={17} />
          </Link>
        </div>
      </div>
    </div>
  )
}

/**
 * App shell for signed-in roles. Pages get { role, user, notify } from useOutletContext().
 */
export default function DashboardLayout({ role }) {
  const user = demoUsers[role]
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const { pathname } = useLocation()

  const notify = useCallback((message) => setNotice(message), [])
  const dismiss = useCallback(() => setNotice(''), [])
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const unread = navigation[role].flatMap((g) => g.items).find((i) => i.icon === 'bell')?.badge

  return (
    <div className="min-h-screen bg-surface-muted">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-surface lg:block">
        <Sidebar role={role} user={user} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/45" onClick={closeMenu} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-surface shadow-modal">
            <Sidebar role={role} user={user} onNavigate={closeMenu} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur sm:px-6">
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="grid size-10 cursor-pointer place-items-center rounded-lg bg-surface-sunken text-ink lg:hidden">
            <Icon name="menu" />
          </button>
          <label className="relative hidden max-w-md flex-1 sm:block">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-placeholder"><Icon name="search" size={16} /></span>
            <span className="sr-only">Search</span>
            <input type="search" placeholder="Search jobs, references, people…" className="h-10 w-full rounded-lg border border-line bg-surface-muted pr-3 pl-9 text-sm text-ink outline-none placeholder:text-placeholder focus:border-brand-400 focus:bg-surface" />
          </label>
          <div className="ml-auto flex items-center gap-2">
            {role === 'customer' && (
              <Link to="/services" className="hidden h-10 items-center gap-2 rounded-lg px-3 text-sm font-bold text-muted hover:bg-surface-sunken hover:text-ink md:inline-flex">
                <Icon name="search" size={16} /> Find a service
              </Link>
            )}
            <Link
              to={`${roleBase[role]}/notifications`}
              aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
              className={`relative grid size-10 place-items-center rounded-lg hover:bg-surface-sunken ${pathname.endsWith('/notifications') ? 'text-brand-600' : 'text-muted'}`}
            >
              <Icon name="bell" />
              {unread && <span className="absolute top-2 right-2 size-2 rounded-full bg-danger-500 ring-2 ring-surface" />}
            </Link>
            <Avatar name={user.name} size="sm" />
          </div>
        </header>

        <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:py-8">
          <Outlet context={{ role, user, notify }} />
        </main>
      </div>

      {notice && <Toast message={notice} onDismiss={dismiss} />}
      <ScrollRestoration />
    </div>
  )
}
