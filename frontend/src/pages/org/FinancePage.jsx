import { useState } from 'react'
import { useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import Tabs from '@/components/ui/Tabs'
import { employeePayments as initialPayroll, getEmployee } from '@/features/employees/data/mockWorkforce'
import { invoices, PAYMENT_METHODS, payments } from '@/features/finance/data/mockFinance'
import { formatDate, formatPrice } from '@/lib/format'

export default function FinancePage() {
  const { user, notify } = useOutletContext()
  const [tab, setTab] = useState('invoices')
  const [payroll, setPayroll] = useState(initialPayroll)

  const orgInvoices = invoices.filter((i) => i.organizationId === user.organizationId)
  const orgPayments = payments.filter((p) => p.organization === user.organization)
  const collected = orgPayments.filter((p) => p.status === 'successful').reduce((s, p) => s + p.amount, 0)
  const outstanding = orgInvoices.filter((i) => i.status !== 'paid').reduce((s, i) => s + i.total, 0)
  const payrollDue = payroll.filter((p) => p.status === 'pending').reduce((s, p) => s + p.net, 0)

  return (
    <>
      <PageHeader title="Invoices & payments" description="Customer invoices, received payments and employee payroll." actions={<Button variant="secondary" icon="download">Export CSV</Button>} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Collected (last 30 days)" value={formatPrice(collected)} trend="+12.4%" icon="wallet" />
        <StatCard label="Outstanding invoices" value={formatPrice(outstanding)} hint={`${orgInvoices.filter((i) => i.status !== 'paid').length} unpaid`} icon="receipt" tone="warning" />
        <StatCard label="Payroll due" value={formatPrice(payrollDue)} hint="November 2026" icon="users" tone="violet" />
      </div>

      <Card className="mt-6" padded={false}>
        <Tabs className="px-3" value={tab} onChange={setTab} tabs={[
          { value: 'invoices', label: 'Invoices', count: orgInvoices.length },
          { value: 'payments', label: 'Customer payments', count: orgPayments.length },
          { value: 'payroll', label: 'Employee payments', count: payroll.length },
        ]} />

        {tab === 'invoices' && (
          <DataTable rows={orgInvoices} columns={[
            { key: 'number', header: 'Invoice', render: (r) => <><span className="block font-bold text-ink">{r.number}</span><span className="text-xs text-faint">{r.ref}</span></> },
            { key: 'customer', header: 'Customer' },
            { key: 'service', header: 'Service' },
            { key: 'issued', header: 'Issued', render: (r) => formatDate(r.issued) },
            { key: 'due', header: 'Due', render: (r) => <span className={r.status !== 'paid' && r.due < '2026-12-17' ? 'font-bold text-danger-600' : ''}>{formatDate(r.due)}</span> },
            { key: 'total', header: 'Total', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.total)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { key: 'action', header: '', className: 'text-right', render: (r) => r.status !== 'paid' ? <Button size="sm" variant="ghost" onClick={() => notify(`Reminder sent to ${r.customer}`)}>Remind</Button> : null },
          ]} />
        )}

        {tab === 'payments' && (
          <DataTable rows={orgPayments} columns={[
            { key: 'txn', header: 'Transaction', render: (r) => <span className="font-mono text-xs text-ink">{r.txn}</span> },
            { key: 'invoice', header: 'Invoice' },
            { key: 'customer', header: 'Customer' },
            { key: 'method', header: 'Method', render: (r) => PAYMENT_METHODS[r.method] },
            { key: 'paidAt', header: 'Date', render: (r) => formatDate(r.paidAt.slice(0, 10)) },
            { key: 'amount', header: 'Amount', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.amount)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]} />
        )}

        {tab === 'payroll' && (
          <DataTable rows={payroll} columns={[
            { key: 'employee', header: 'Employee', render: (r) => <span className="flex items-center gap-3"><Avatar name={getEmployee(r.employeeId).name} size="sm" /><span className="font-bold text-ink">{getEmployee(r.employeeId).name}</span></span> },
            { key: 'period', header: 'Period' },
            { key: 'hours', header: 'Hours' },
            { key: 'gross', header: 'Gross', render: (r) => formatPrice(r.gross) },
            { key: 'deductions', header: 'EPF / deductions', render: (r) => formatPrice(r.deductions) },
            { key: 'net', header: 'Net pay', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.net)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'action', header: '', className: 'text-right', render: (r) => r.status === 'pending'
                ? <Button size="sm" onClick={() => { setPayroll(payroll.map((p) => (p.id === r.id ? { ...p, status: 'paid', paidOn: '2026-12-17' } : p))); notify('Payment recorded') }}>Mark paid</Button>
                : <span className="text-xs text-subtle">{formatDate(r.paidOn)}</span>,
            },
          ]} />
        )}
      </Card>
    </>
  )
}
