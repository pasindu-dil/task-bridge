import { useState } from 'react'
import { useNavigate } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { organizations } from '@/features/organizations/data/mockOrganizations'
import { categories } from '@/features/services/data/mockServices'

const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? slug

export default function AdminOrganizationsPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('pending')
  const [query, setQuery] = useState('')
  const rows = organizations
    .filter((o) => o.status === tab)
    .filter((o) => !query || `${o.name} ${o.regNo} ${o.district}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <PageHeader title="Organizations" description="Verify new service providers and manage existing ones." />
      <Card padded={false}>
        <div className="flex flex-wrap items-end justify-between gap-3 px-3 pt-2">
          <Tabs className="border-b-0" value={tab} onChange={setTab} tabs={['pending', 'verified', 'suspended'].map((s) => ({
            value: s, label: s === 'pending' ? 'Awaiting verification' : s[0].toUpperCase() + s.slice(1), count: organizations.filter((o) => o.status === s).length,
          }))} />
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, reg. no, district" className="mb-2 w-full sm:w-72" />
        </div>
        <div className="border-t border-line">
          <DataTable rows={rows} onRowClick={(r) => navigate(`/admin/organizations/${r.id}`)} empty="No organizations in this list." columns={[
            { key: 'name', header: 'Organization', render: (r) => <span className="flex items-center gap-3"><Avatar name={r.name} size="sm" square /><span><span className="block font-bold text-ink">{r.name}</span><span className="text-xs text-subtle">{r.email}</span></span></span> },
            { key: 'regNo', header: 'Reg. no' },
            { key: 'categories', header: 'Category', render: (r) => r.categories.map(categoryName).join(', ') },
            { key: 'district', header: 'District' },
            { key: 'employees', header: 'Staff' },
            { key: 'rating', header: 'Rating', render: (r) => `★ ${r.rating}` },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]} />
        </div>
      </Card>
    </>
  )
}
