import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import Field from '@/components/ui/Field'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import { inputClass, selectClass } from '@/components/ui/styles'
import { employees as initialEmployees } from '@/features/employees/data/mockWorkforce'
import { categories } from '@/features/services/data/mockServices'

const SKILLS = ['Deep cleaning', 'Kitchen', 'Carpet care', 'Upholstery', 'Post-construction', 'Window cleaning', 'Move-in/out', 'Equipment', 'Team lead']

export default function EmployeesPage() {
  const { notify } = useOutletContext()
  const navigate = useNavigate()
  const [employees, setEmployees] = useState(initialEmployees)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [adding, setAdding] = useState(false)
  const [skills, setSkills] = useState([])

  const rows = employees.filter((e) =>
    (!status || e.status === status) &&
    (!query || `${e.name} ${e.title} ${e.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase())))

  const addEmployee = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setEmployees([...employees, {
      id: Date.now(), name: data.get('name'), title: data.get('title'), phone: data.get('phone'), email: data.get('email'),
      categories: [data.get('category')], skills, status: 'active', rating: 0, jobsCompleted: 0, activeJobs: 0, hoursThisWeek: 0,
      hourlyRate: Number(data.get('rate')), joined: '2026-12-17', district: 'Colombo',
    }])
    setAdding(false)
    setSkills([])
    notify(`${data.get('name')} added to your team`)
  }

  return (
    <>
      <PageHeader
        title="Employees"
        description={`${employees.length} people · ${employees.filter((e) => e.status === 'active').length} active`}
        actions={<Button icon="plus" onClick={() => setAdding(true)}>Add employee</Button>}
      />

      <Card padded={false}>
        <div className="flex flex-wrap gap-3 border-b border-line p-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search by name, role or skill" className="min-w-60 flex-1" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${selectClass} h-10 w-44`} aria-label="Filter by status">
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="on_leave">On leave</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <DataTable
          rows={rows}
          onRowClick={(row) => navigate(`/org/employees/${row.id}`)}
          empty="No employees match your search."
          columns={[
            { key: 'name', header: 'Employee', render: (r) => <span className="flex items-center gap-3"><Avatar name={r.name} size="sm" /><span><span className="block font-bold text-ink">{r.name}</span><span className="text-xs text-subtle">{r.title}</span></span></span> },
            { key: 'skills', header: 'Skills', render: (r) => <span className="flex flex-wrap gap-1">{r.skills.slice(0, 3).map((s) => <Badge key={s}>{s}</Badge>)}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { key: 'rating', header: 'Rating', render: (r) => r.rating ? <span className="font-bold text-ink">★ {r.rating}</span> : <span className="text-faint">New</span> },
            { key: 'jobs', header: 'Active / done', render: (r) => <span><strong className="text-ink">{r.activeJobs}</strong> / {r.jobsCompleted}</span> },
            { key: 'hours', header: 'Hours this week', render: (r) => <span className="flex w-32 items-center gap-2"><ProgressBar value={r.hoursThisWeek} max={45} tone={r.hoursThisWeek > 36 ? 'warning' : 'brand'} label="Weekly hours" /><span className="text-xs">{r.hoursThisWeek}h</span></span> },
          ]}
        />
      </Card>

      <Dialog
        open={adding}
        onClose={() => setAdding(false)}
        size="lg"
        title="Add employee"
        description="Employees get a login to see assignments, record attendance and request leave."
        footer={<><Button variant="secondary" onClick={() => setAdding(false)}>Cancel</Button><Button type="submit" form="employee-form">Add employee</Button></>}
      >
        <form id="employee-form" onSubmit={addEmployee} className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required><input name="name" required className={inputClass} /></Field>
          <Field label="Job title" required><input name="title" required placeholder="e.g. Cleaner" className={inputClass} /></Field>
          <Field label="Email" required><input name="email" type="email" required className={inputClass} /></Field>
          <Field label="Phone" required><input name="phone" type="tel" required className={inputClass} /></Field>
          <Field label="NIC number" required><input name="nic" required className={inputClass} /></Field>
          <Field label="Hourly rate (Rs.)" required><input name="rate" type="number" min="0" required defaultValue="500" className={inputClass} /></Field>
          <Field label="Service category" className="sm:col-span-2">
            <select name="category" className={selectClass}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
          </Field>
          <div className="sm:col-span-2">
            <p className="mb-2 text-xs font-extrabold text-ink">Skills & qualifications</p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((s) => {
                const on = skills.includes(s)
                return (
                  <button key={s} type="button" aria-pressed={on} onClick={() => setSkills(on ? skills.filter((x) => x !== s) : [...skills, s])}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition ${on ? 'border-brand-500 bg-brand-500 text-white' : 'border-line text-muted hover:border-brand-400'}`}>
                    {s}
                  </button>
                )
              })}
            </div>
          </div>
        </form>
      </Dialog>
    </>
  )
}
