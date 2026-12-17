// Mirrors `invoices` and `payments` (simulated, offline payments).

export const TAX_RATE = 0.18 // VAT applied on invoices in the demo

export const invoices = [
  { id: 1, number: 'INV-2026-0142', ref: 'TB-2611-0127', customerId: 101, customer: 'Nimal Perera', organizationId: 3, organization: 'VoltLine Electrical', service: 'Certified Electrician Visit', issued: '2026-12-10', due: '2026-12-24', subtotal: 2800, tax: 504, status: 'issued' },
  { id: 2, number: 'INV-2026-0118', ref: 'TB-2611-0093', customerId: 101, customer: 'Nimal Perera', organizationId: 10, organization: 'MoveEasy Lanka', service: 'House Shifting (2-3 bedrooms)', issued: '2026-11-28', due: '2026-12-12', subtotal: 18000, tax: 3240, status: 'paid' },
  { id: 3, number: 'INV-2026-0097', ref: 'JP-2611-0031', customerId: 101, customer: 'Nimal Perera', organizationId: 8, organization: 'GreenThumb Gardens', service: 'Garden cleanup and hedge trimming', issued: '2026-11-15', due: '2026-11-29', subtotal: 4800, tax: 864, status: 'paid' },
  { id: 4, number: 'INV-2026-0151', ref: 'TB-2612-0031', customerId: 106, customer: 'Tharindu Jayawardena', organizationId: 1, organization: 'CleanPro Services', service: 'Complete Home Deep Cleaning', issued: '2026-12-12', due: '2026-12-26', subtotal: 8500, tax: 1530, status: 'paid' },
  { id: 5, number: 'INV-2026-0139', ref: 'TB-2612-0022', customerId: 110, customer: 'Ruwini Dissanayake', organizationId: 1, organization: 'CleanPro Services', service: 'Kitchen Deep Clean', issued: '2026-12-08', due: '2026-12-22', subtotal: 5500, tax: 990, status: 'partially_paid' },
  { id: 6, number: 'INV-2026-0126', ref: 'TB-2611-0188', customerId: 111, customer: 'Ashan de Silva', organizationId: 1, organization: 'CleanPro Services', service: 'Post-construction Cleaning', issued: '2026-11-30', due: '2026-12-14', subtotal: 16500, tax: 2970, status: 'issued' },
  { id: 7, number: 'INV-2026-0109', ref: 'TB-2611-0150', customerId: 105, customer: 'Malini Gunawardena', organizationId: 1, organization: 'CleanPro Services', service: 'Sofa & Carpet Shampooing', issued: '2026-11-22', due: '2026-12-06', subtotal: 6000, tax: 1080, status: 'paid' },
].map((inv) => ({ ...inv, total: inv.subtotal + inv.tax }))

export const payments = [
  { id: 1, txn: 'TXN-8F31C2A9', invoice: 'INV-2026-0118', customer: 'Nimal Perera', organization: 'MoveEasy Lanka', amount: 21240, method: 'card', status: 'successful', paidAt: '2026-11-29 18:22' },
  { id: 2, txn: 'TXN-77D0B145', invoice: 'INV-2026-0097', customer: 'Nimal Perera', organization: 'GreenThumb Gardens', amount: 5664, method: 'bank_transfer', status: 'successful', paidAt: '2026-11-16 09:05' },
  { id: 3, txn: 'TXN-A12E9F03', invoice: 'INV-2026-0151', customer: 'Tharindu Jayawardena', organization: 'CleanPro Services', amount: 10030, method: 'card', status: 'successful', paidAt: '2026-12-12 16:40' },
  { id: 4, txn: 'TXN-5BC44E10', invoice: 'INV-2026-0139', customer: 'Ruwini Dissanayake', organization: 'CleanPro Services', amount: 3000, method: 'cash', status: 'successful', paidAt: '2026-12-08 13:10' },
  { id: 5, txn: 'TXN-E901AA27', invoice: 'INV-2026-0109', customer: 'Malini Gunawardena', organization: 'CleanPro Services', amount: 7080, method: 'card', status: 'successful', paidAt: '2026-11-23 10:55' },
  { id: 6, txn: 'TXN-0C7D3B88', invoice: 'INV-2026-0126', customer: 'Ashan de Silva', organization: 'CleanPro Services', amount: 19470, method: 'card', status: 'failed', paidAt: '2026-12-01 20:14' },
  { id: 7, txn: 'TXN-3E6F12C4', invoice: 'INV-2026-0144', customer: 'Kavindi Herath', organization: 'SparkleWorks Lanka', amount: 14160, method: 'bank_transfer', status: 'pending', paidAt: '2026-12-16 11:30' },
  { id: 8, txn: 'TXN-91AB0D55', invoice: 'INV-2026-0101', customer: 'Sachini Perera', organization: 'AquaFix Experts', amount: 3776, method: 'card', status: 'refunded', paidAt: '2026-11-18 08:45' },
]

export const PAYMENT_METHODS = { card: 'Card', bank_transfer: 'Bank transfer', cash: 'Cash' }

// Demo organization revenue (LKR) by month.
export const monthlyRevenue = [
  { label: 'Jul', value: 312000 }, { label: 'Aug', value: 358000 }, { label: 'Sep', value: 341000 },
  { label: 'Oct', value: 402000 }, { label: 'Nov', value: 428500 }, { label: 'Dec', value: 482000 },
]
