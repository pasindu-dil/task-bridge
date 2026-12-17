import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import Field from '@/components/ui/Field'
import Icon from '@/components/ui/Icon'
import { inputClass, selectClass, textareaClass } from '@/components/ui/styles'
import { demoUsers } from '@/features/auth/data/demoUsers'
import { findOrganizationByName } from '@/features/organizations/data/mockOrganizations'
import { districts, services } from '@/features/services/data/mockServices'
import { TAX_RATE } from '@/features/finance/data/mockFinance'
import { formatDayMonth, formatPrice, formatShortDate, formatTime, formatWeekday } from '@/lib/format'

// Next 10 days from tomorrow (demo "today" is 17 Dec 2026). Built from local date parts,
// not toISOString(), which would shift the day in UTC+5:30.
const pad = (n) => String(n).padStart(2, '0')
const dates = Array.from({ length: 10 }, (_, i) => {
  const d = new Date(2026, 11, 18 + i)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
})
const SLOTS = ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30']
// Pretend some slots are already taken (by date index + slot index).
const isTaken = (dateIndex, slotIndex) => (dateIndex * 3 + slotIndex * 5) % 7 === 0

function StepTitle({ number, children }) {
  return (
    <h2 className="flex items-center gap-3 text-base font-extrabold text-ink">
      <span className="grid size-7 place-items-center rounded-full bg-brand-500 text-xs text-white">{number}</span>
      {children}
    </h2>
  )
}

export default function BookServicePage() {
  const { serviceId } = useParams()
  const service = services.find((s) => s.id === Number(serviceId))
  const customer = demoUsers.customer
  const [date, setDate] = useState(dates[0])
  const [slot, setSlot] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  if (!service) {
    return (
      <div className="mx-auto max-w-xl py-20">
        <EmptyState icon="search" title="Service not found" action={<Button to="/services">Browse services</Button>} />
      </div>
    )
  }

  const org = findOrganizationByName(service.company)
  const tax = Math.round(service.price * TAX_RATE)

  if (confirmed) {
    return (
      <div className="bg-surface-muted px-5 py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-line bg-surface p-8 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-500 text-white shadow-brand"><Icon name="check" size={30} /></span>
          <h1 className="mt-5 text-2xl font-extrabold text-ink">Booking request sent</h1>
          <p className="mt-2 text-sm text-muted">{service.company} will confirm within {org?.responseTime ?? 'a few hours'}. We'll notify you when a team is assigned.</p>
          <dl className="mt-6 grid gap-2 rounded-xl bg-surface-muted p-4 text-left text-sm">
            <div className="flex justify-between"><dt className="text-subtle">Reference</dt><dd className="font-bold text-ink">TB-2612-0048</dd></div>
            <div className="flex justify-between"><dt className="text-subtle">Service</dt><dd className="font-bold text-ink">{service.name}</dd></div>
            <div className="flex justify-between"><dt className="text-subtle">When</dt><dd className="font-bold text-ink">{formatShortDate(date)}, {formatTime(slot)}</dd></div>
          </dl>
          <div className="mt-6 flex justify-center gap-2">
            <Button to="/customer/bookings">View my bookings</Button>
            <Button to="/services" variant="secondary">Book another</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface-muted pb-16">
      <div className="mx-auto max-w-[1240px] px-5 pt-8 sm:px-7">
        <nav aria-label="Breadcrumb" className="text-xs text-faint">
          <Link to="/services" className="hover:text-brand-600">Find a service</Link><span className="mx-2">/</span>
          <span className="font-semibold text-muted">Book</span>
        </nav>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Book {service.name}</h1>
        <p className="mt-1 text-sm text-muted">with {org ? <Link to={`/organizations/${org.id}`} className="font-bold text-brand-600">{service.company}</Link> : service.company}</p>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); if (slot) setConfirmed(true) }}
        className="mx-auto mt-8 grid max-w-[1240px] gap-6 px-5 sm:px-7 lg:grid-cols-[1fr_360px]"
      >
        <div className="grid gap-6">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <StepTitle number="1">Choose a date</StepTitle>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {dates.map((d) => {
                const [weekday, [day, month]] = [formatWeekday(d), formatDayMonth(d).split(' ')]
                const active = d === date
                return (
                  <button key={d} type="button" onClick={() => { setDate(d); setSlot('') }}
                    className={`flex w-16 shrink-0 cursor-pointer flex-col items-center rounded-xl border py-3 transition ${active ? 'border-brand-500 bg-brand-500 text-white shadow-brand' : 'border-line text-muted hover:border-brand-400'}`}>
                    <span className="text-[11px] font-bold uppercase">{weekday}</span>
                    <span className={`text-xl font-extrabold ${active ? '' : 'text-ink'}`}>{day}</span>
                    <span className="text-[11px]">{month}</span>
                  </button>
                )
              })}
            </div>

            <h3 className="mt-6 text-sm font-extrabold text-ink">Available start times</h3>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {SLOTS.map((s, i) => {
                const taken = isTaken(dates.indexOf(date), i)
                return (
                  <button key={s} type="button" disabled={taken} onClick={() => setSlot(s)}
                    className={`h-11 cursor-pointer rounded-lg border text-sm font-bold transition disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-muted disabled:text-faint disabled:line-through ${slot === s ? 'border-brand-500 bg-brand-50 text-brand-600' : 'border-line text-ink hover:border-brand-400'}`}>
                    {formatTime(s)}
                  </button>
                )
              })}
            </div>
            <p className="mt-3 text-xs text-subtle">Estimated duration ~{service.durationHrs} hrs. Crossed-out times are already booked.</p>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <StepTitle number="2">Service address</StepTitle>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Address" required className="sm:col-span-2"><input required defaultValue="24/3 Galle Road" className={inputClass} /></Field>
              <Field label="City" required><input required defaultValue={customer.city} className={inputClass} /></Field>
              <Field label="District" required>
                <select className={selectClass} defaultValue={customer.district}>{districts.map((d) => <option key={d}>{d}</option>)}</select>
              </Field>
              <Field label="Contact number" required><input required defaultValue={customer.phone} className={inputClass} /></Field>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <StepTitle number="3">Special requirements</StepTitle>
            <Field label="Anything the team should know?" hint="Access instructions, pets, equipment, areas to focus on…" className="mt-4">
              <textarea className={textareaClass} placeholder="e.g. Two bedrooms and a balcony. Please bring a ladder." />
            </Field>
          </section>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-base font-extrabold text-ink">Booking summary</h2>
            <dl className="mt-4 grid gap-3 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-subtle">Service</dt><dd className="text-right font-bold text-ink">{service.name}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-subtle">Provider</dt><dd className="text-right font-bold text-ink">{service.company}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-subtle">Date</dt><dd className="font-bold text-ink">{formatShortDate(date)}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-subtle">Time</dt><dd className={`font-bold ${slot ? 'text-ink' : 'text-faint'}`}>{slot ? formatTime(slot) : 'Select a time'}</dd></div>
            </dl>
            <dl className="mt-5 grid gap-2 border-t border-line pt-5 text-sm">
              <div className="flex justify-between"><dt className="text-subtle">Service price</dt><dd className="text-ink">{formatPrice(service.price)}</dd></div>
              <div className="flex justify-between"><dt className="text-subtle">VAT (18%)</dt><dd className="text-ink">{formatPrice(tax)}</dd></div>
              <div className="mt-2 flex justify-between text-base"><dt className="font-extrabold text-ink">Estimated total</dt><dd className="font-extrabold text-ink">{formatPrice(service.price + tax)}</dd></div>
            </dl>
            <Button type="submit" size="lg" className="mt-6 w-full" disabled={!slot}>Confirm booking request</Button>
            <p className="mt-3 flex items-start gap-2 text-xs text-subtle">
              <Icon name="shield" size={15} /> No payment now. You'll get an invoice after the job is completed.
            </p>
          </section>
        </aside>
      </form>
    </div>
  )
}
