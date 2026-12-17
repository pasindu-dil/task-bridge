import { useState } from 'react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import SearchInput from '@/components/ui/SearchInput'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import { selectClass } from '@/components/ui/styles'
import { PAYMENT_METHODS, payments } from '@/features/finance/data/mockFinance'
import { formatPrice } from '@/lib/format'

export default function AdminTransactionsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const rows = payments.filter((p) => (!status || p.status === status) && (!query || `${p.txn} ${p.invoice} ${p.customer} ${p.organization}`.toLowerCase().includes(query.toLowerCase())))
  const sum = (s) => payments.filter((p) => p.status === s).reduce((t, p) => t + p.amount, 0)

  return (
    <>
      <PageHeader title="Transactions" description="Every payment recorded on the platform." actions={<Button variant="secondary" icon="download">Export CSV</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Successful" value={formatPrice(sum('successful'))} icon="check" />
        <StatCard label="Pending" value={formatPrice(sum('pending'))} icon="clock" tone="warning" />
        <StatCard label="Failed" value={formatPrice(sum('failed'))} icon="alert" tone="danger" />
        <StatCard label="Refunded" value={formatPrice(sum('refunded'))} icon="receipt" tone="violet" />
      </div>
      <Card className="mt-6" padded={false}>
        <div className="flex flex-wrap gap-3 border-b border-line p-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search transaction, invoice, customer, organization" className="min-w-60 flex-1" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${selectClass} h-10 w-44`} aria-label="Filter by status">
            <option value="">All statuses</option>
            {['successful', 'pending', 'failed', 'refunded'].map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
        <DataTable rows={rows} empty="No transactions match." columns={[
          { key: 'txn', header: 'Transaction', render: (r) => <span className="font-mono text-xs text-ink">{r.txn}</span> },
          { key: 'paidAt', header: 'Date', render: (r) => r.paidAt },
          { key: 'customer', header: 'Customer' },
          { key: 'organization', header: 'Organization' },
          { key: 'invoice', header: 'Invoice' },
          { key: 'method', header: 'Method', render: (r) => PAYMENT_METHODS[r.method] },
          { key: 'amount', header: 'Amount', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.amount)}</span> },
          { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]} />
      </Card>
    </>
  )
}
