import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import { selectClass } from '@/components/ui/styles'
import { users as initialUsers } from '@/features/admin/data/mockAdmin'
import { ROLES } from '@/features/auth/data/demoUsers'
import { formatDate } from '@/lib/format'

const roleTone = { customer: 'info', org_manager: 'violet', employee: 'neutral', admin: 'dark' }

export default function AdminUsersPage() {
  const { notify } = useOutletContext()
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('')
  const rows = users.filter((u) => (!role || u.role === role) && (!query || `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())))

  const setStatus = (user, status) => {
    setUsers(users.map((u) => (u.id === user.id ? { ...u, status } : u)))
    notify(`${user.name} ${status === 'suspended' ? 'suspended' : 'reactivated'}`)
  }

  return (
    <>
      <PageHeader title="Users" description="All accounts across customers, organizations, employees and administrators." />
      <Card padded={false}>
        <div className="flex flex-wrap gap-3 border-b border-line p-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search name or email" className="min-w-60 flex-1" />
          <select value={role} onChange={(e) => setRole(e.target.value)} className={`${selectClass} h-10 w-52`} aria-label="Filter by role">
            <option value="">All roles</option>
            {Object.entries(ROLES).map(([value, r]) => <option key={value} value={value}>{r.label}</option>)}
          </select>
        </div>
        <DataTable rows={rows} columns={[
          { key: 'name', header: 'User', render: (r) => <span className="flex items-center gap-3"><Avatar name={r.name} size="sm" /><span><span className="block font-bold text-ink">{r.name}</span><span className="text-xs text-subtle">{r.email}</span></span></span> },
          { key: 'role', header: 'Role', render: (r) => <Badge tone={roleTone[r.role]}>{ROLES[r.role].label}</Badge> },
          { key: 'joined', header: 'Joined', render: (r) => formatDate(r.joined) },
          { key: 'lastActive', header: 'Last active' },
          { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          {
            key: 'action', header: '', className: 'text-right', render: (r) => r.role === 'admin' ? null
              : r.status === 'suspended'
                ? <Button size="sm" variant="secondary" onClick={() => setStatus(r, 'active')}>Reactivate</Button>
                : <Button size="sm" variant="danger-outline" onClick={() => setStatus(r, 'suspended')}>Suspend</Button>,
          },
        ]} />
      </Card>
    </>
  )
}
