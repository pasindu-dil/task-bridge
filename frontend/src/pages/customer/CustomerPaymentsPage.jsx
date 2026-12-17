import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import PaymentDialog from '@/features/finance/components/PaymentDialog'
import { invoices as allInvoices, PAYMENT_METHODS, payments } from '@/features/finance/data/mockFinance'
import { formatDate, formatPrice } from '@/lib/format'

export default function CustomerPaymentsPage() {
  const { user, notify } = useOutletContext()
  const [invoices, setInvoices] = useState(allInvoices.filter((i) => i.customerId === user.id))
  const [paying, setPaying] = useState(null)
  const myPayments = payments.filter((p) => p.customer === user.name)

  const outstanding = invoices.filter((i) => i.status !== 'paid').reduce((s, i) => s + i.total, 0)
  const paid = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.total, 0)

  return (
    <>
      <PageHeader title="Payments" description="Invoices from your completed jobs and your transaction history." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Outstanding" value={formatPrice(outstanding)} hint={`${invoices.filter((i) => i.status !== 'paid').length} invoice(s) due`} icon="receipt" tone="warning" />
        <StatCard label="Paid this year" value={formatPrice(paid)} icon="check" />
        <StatCard label="Saved with quotes" value={formatPrice(3700)} hint="vs. average budget" icon="tag" tone="violet" />
      </div>

      <Card title="Invoices" className="mt-6" padded={false}>
        <DataTable
          rows={invoices}
          columns={[
            { key: 'number', header: 'Invoice', render: (r) => <span className="font-bold text-ink">{r.number}</span> },
            { key: 'service', header: 'Service', render: (r) => <><span className="block text-ink">{r.service}</span><span className="text-xs text-subtle">{r.organization}</span></> },
            { key: 'issued', header: 'Issued', render: (r) => formatDate(r.issued) },
            { key: 'due', header: 'Due', render: (r) => formatDate(r.due) },
            { key: 'total', header: 'Amount', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.total)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { key: 'action', header: '', className: 'text-right', render: (r) => r.status !== 'paid' ? <Button size="sm" onClick={() => setPaying(r)}>Pay now</Button> : <Button size="sm" variant="ghost" icon="download">PDF</Button> },
          ]}
        />
      </Card>

      <Card title="Transaction history" className="mt-6" padded={false}>
        <DataTable
          rows={myPayments}
          empty="No transactions yet."
          columns={[
            { key: 'txn', header: 'Transaction', render: (r) => <span className="font-mono text-xs text-ink">{r.txn}</span> },
            { key: 'invoice', header: 'Invoice' },
            { key: 'organization', header: 'Paid to' },
            { key: 'method', header: 'Method', render: (r) => PAYMENT_METHODS[r.method] },
            { key: 'paidAt', header: 'Date', render: (r) => formatDate(r.paidAt.slice(0, 10)) },
            { key: 'amount', header: 'Amount', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.amount)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </Card>

      <PaymentDialog
        open={Boolean(paying)}
        invoice={paying}
        onClose={() => setPaying(null)}
        onPaid={(invoice) => {
          setInvoices(invoices.map((i) => (i.id === invoice.id ? { ...i, status: 'paid' } : i)))
          setPaying(null)
          notify(`${invoice.number} paid successfully`)
        }}
      />
    </>
  )
}
