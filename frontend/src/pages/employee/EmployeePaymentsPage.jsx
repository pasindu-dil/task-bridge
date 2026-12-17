import { useOutletContext } from 'react-router'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'
import { employeePayments, getEmployee } from '@/features/employees/data/mockWorkforce'
import { formatDate, formatPrice } from '@/lib/format'

export default function EmployeePaymentsPage() {
  const { user } = useOutletContext()
  const employee = getEmployee(user.employeeId)
  const slips = employeePayments.filter((p) => p.employeeId === employee.id)
  const latest = slips[0]
  const epf = Math.round(latest.gross * 0.08)

  return (
    <>
      <PageHeader title="Payslips" description="Your monthly pay, calculated from recorded working hours." />
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card title={`Latest payslip · ${latest.period}`} action={<StatusBadge status={latest.status} />}>
          <p className="text-xs text-subtle">Net pay</p>
          <p className="text-3xl font-extrabold tracking-tight text-ink">{formatPrice(latest.net)}</p>
          <p className="text-xs text-subtle">Paid on {formatDate(latest.paidOn)} to Commercial Bank ••• 4821</p>
          <dl className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-subtle">Hours worked</dt><dd className="text-ink">{latest.hours} h × {formatPrice(employee.hourlyRate)}</dd></div>
            <div className="flex justify-between"><dt className="text-subtle">Gross pay</dt><dd className="text-ink">{formatPrice(latest.gross)}</dd></div>
            <div className="flex justify-between"><dt className="text-subtle">EPF (8%)</dt><dd className="text-danger-600">− {formatPrice(epf)}</dd></div>
            <div className="flex justify-between"><dt className="text-subtle">Other deductions</dt><dd className="text-danger-600">− {formatPrice(latest.deductions - epf)}</dd></div>
            <div className="mt-1 flex justify-between border-t border-line pt-2 font-extrabold text-ink"><dt>Net pay</dt><dd>{formatPrice(latest.net)}</dd></div>
          </dl>
          <Button variant="secondary" icon="download" className="mt-5 w-full">Download PDF</Button>
        </Card>

        <Card title="Payment history" padded={false}>
          <DataTable rows={slips} columns={[
            { key: 'period', header: 'Period', render: (r) => <span className="font-bold text-ink">{r.period}</span> },
            { key: 'hours', header: 'Hours', render: (r) => `${r.hours} h` },
            { key: 'gross', header: 'Gross', render: (r) => formatPrice(r.gross) },
            { key: 'deductions', header: 'Deductions', render: (r) => formatPrice(r.deductions) },
            { key: 'net', header: 'Net', className: 'text-right', render: (r) => <span className="font-bold text-ink">{formatPrice(r.net)}</span> },
            { key: 'paidOn', header: 'Paid on', render: (r) => (r.paidOn ? formatDate(r.paidOn) : '—') },
            { key: 'pdf', header: '', className: 'text-right', render: () => <Button size="sm" variant="ghost" icon="download">PDF</Button> },
          ]} />
        </Card>
      </div>
    </>
  )
}
