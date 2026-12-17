const lkr = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 })

/** 8500 -> "Rs. 8,500" */
export const formatPrice = (amount) => `Rs. ${lkr.format(amount)}`

/** 0 -> "Today", 1 -> "Tomorrow", 5 -> "In 5 days" */
export const formatAvailability = (days) => {
  if (days <= 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return `In ${days} days`
}

/** "in_progress" -> "In progress" */
export const formatStatus = (status) => status.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const shortDateFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

// Date-only strings are parsed as local dates (new Date('2026-12-20') would be UTC midnight).
const toDate = (iso) => new Date(iso.length === 10 ? `${iso}T00:00` : iso)

/** "2026-12-20" -> "20 Dec 2026" */
export const formatDate = (iso) => dateFmt.format(toDate(iso))

/** "2026-12-20" -> "Sun 20 Dec" */
export const formatShortDate = (iso) => shortDateFmt.format(toDate(iso))

/** "2026-12-20" -> "Sun" */
export const formatWeekday = (iso) => toDate(iso).toLocaleDateString('en-GB', { weekday: 'short' })

/** "2026-12-20" -> "20 Dec" */
export const formatDayMonth = (iso) => toDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** "14:30" -> "2:30 PM" */
export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}
