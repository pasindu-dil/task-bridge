import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import Tabs from '@/components/ui/Tabs'
import { notificationsByRole } from '@/features/notifications/data/mockNotifications'

const TYPE_STYLE = {
  booking: ['calendar', 'bg-brand-50 text-brand-600'],
  job: ['briefcase', 'bg-info-50 text-info-600'],
  payment: ['wallet', 'bg-violet-50 text-violet-600'],
  leave: ['clipboard', 'bg-warning-50 text-warning-600'],
  review: ['star', 'bg-warning-50 text-warning-600'],
  alert: ['alert', 'bg-danger-50 text-danger-600'],
  system: ['bell', 'bg-surface-sunken text-muted'],
}

const timeAgo = (iso) => {
  const minutes = Math.round((new Date('2026-12-17T15:00') - new Date(iso)) / 60000)
  if (minutes < 60) return `${minutes} min ago`
  if (minutes < 1440) return `${Math.round(minutes / 60)} h ago`
  const days = Math.round(minutes / 1440)
  return days === 1 ? 'Yesterday' : `${days} days ago`
}

/** Notification centre for every role (route: /<role>/notifications). */
export default function NotificationsPage() {
  const { role } = useOutletContext()
  const [items, setItems] = useState(notificationsByRole[role] ?? [])
  const [tab, setTab] = useState('all')
  const visible = items.filter((n) => tab === 'all' || !n.read).sort((a, b) => b.time.localeCompare(a.time))
  const unread = items.filter((n) => !n.read).length

  return (
    <>
      <PageHeader
        title="Notifications"
        description="Updates about your jobs, payments and account."
        actions={unread > 0 && <Button variant="secondary" icon="check" onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}>Mark all as read</Button>}
      />
      <Card padded={false} className="max-w-3xl">
        <Tabs className="px-3" value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'All', count: items.length }, { value: 'unread', label: 'Unread', count: unread }]} />
        {visible.length ? (
          <ul className="divide-y divide-line">
            {visible.map((n) => {
              const [icon, tone] = TYPE_STYLE[n.type] ?? TYPE_STYLE.system
              const Wrapper = n.to ? Link : 'div'
              return (
                <li key={n.id}>
                  <Wrapper {...(n.to ? { to: n.to } : {})} onClick={() => setItems(items.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                    className={`flex gap-4 px-5 py-4 transition ${n.to ? 'hover:bg-surface-muted' : ''} ${n.read ? '' : 'bg-brand-50/40'}`}>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full ${tone}`}><Icon name={icon} size={18} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className={`text-sm text-ink ${n.read ? 'font-semibold' : 'font-extrabold'}`}>{n.title}</span>
                        <span className="shrink-0 text-[11px] text-faint">{timeAgo(n.time)}</span>
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{n.body}</span>
                    </span>
                    {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-500" aria-label="Unread" />}
                  </Wrapper>
                </li>
              )
            })}
          </ul>
        ) : <EmptyState icon="bell" title="You're all caught up" />}
      </Card>
    </>
  )
}
