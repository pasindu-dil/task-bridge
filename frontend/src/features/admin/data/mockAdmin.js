// Platform-wide data for the administrator screens.

export const platformStats = {
  users: 4826, customers: 4310, organizations: 186, pendingVerifications: 2, activeJobs: 342, openDisputes: 4,
  gmvThisMonth: 18450000, gmvTrend: '+14.2%', bookingsThisMonth: 2140,
}

export const monthlyBookings = [
  { label: 'Jul', value: 1420 }, { label: 'Aug', value: 1580 }, { label: 'Sep', value: 1610 },
  { label: 'Oct', value: 1840 }, { label: 'Nov', value: 1975 }, { label: 'Dec', value: 2140 },
]

export const users = [
  { id: 101, name: 'Nimal Perera', email: 'nimal.perera@example.lk', role: 'customer', status: 'active', joined: '2025-03-12', lastActive: 'Today' },
  { id: 102, name: 'Ayesha Fernando', email: 'ayesha.f@example.lk', role: 'customer', status: 'active', joined: '2025-07-02', lastActive: 'Today' },
  { id: 201, name: 'Ruwan Jayasinghe', email: 'ruwan@cleanpro.lk', role: 'org_manager', status: 'active', joined: '2019-06-01', lastActive: 'Today' },
  { id: 301, name: 'Kasun Silva', email: 'kasun.silva@cleanpro.lk', role: 'employee', status: 'active', joined: '2019-06-01', lastActive: 'Today' },
  { id: 202, name: 'Sajith Ranasinghe', email: 'sajith@freshnest.lk', role: 'org_manager', status: 'active', joined: '2026-12-10', lastActive: 'Yesterday' },
  { id: 103, name: 'Chamara Wijesinghe', email: 'chamara.w@example.lk', role: 'customer', status: 'active', joined: '2026-01-19', lastActive: '2 days ago' },
  { id: 104, name: 'Dinesh Pathirana', email: 'dinesh.p@example.lk', role: 'customer', status: 'suspended', joined: '2025-11-03', lastActive: '3 weeks ago' },
  { id: 203, name: 'Lakmal Herath', email: 'lakmal@leafline.lk', role: 'org_manager', status: 'suspended', joined: '2023-05-22', lastActive: '1 month ago' },
  { id: 302, name: 'Dilini Fernando', email: 'dilini.f@cleanpro.lk', role: 'employee', status: 'active', joined: '2020-02-15', lastActive: 'Today' },
  { id: 105, name: 'Ishani Karunaratne', email: 'ishani.k@example.lk', role: 'customer', status: 'inactive', joined: '2024-09-08', lastActive: '6 months ago' },
  { id: 2, name: 'Pasan Abeysekara', email: 'pasan@taskbridge.lk', role: 'admin', status: 'active', joined: '2024-01-01', lastActive: 'Today' },
]

export const disputes = [
  { id: 'DSP-1042', ref: 'TB-2612-0019', type: 'dispute', subject: 'Charged for 3 hours, team stayed 2 hours', customer: 'Kavindi Herath', organization: 'SparkleWorks Lanka', amount: 4500, priority: 'high', status: 'open', opened: '2026-12-16', description: 'Invoice shows 3 hours of work but the team left after about 2 hours. Requesting a partial refund.' },
  { id: 'DSP-1039', ref: 'TB-2612-0007', type: 'complaint', subject: 'Employee was rude and left early', customer: 'Dinesh Pathirana', organization: 'StrongHands Labour', amount: null, priority: 'medium', status: 'investigating', opened: '2026-12-12', description: 'One of the helpers argued with my father and left before the furniture was assembled.' },
  { id: 'DSP-1036', ref: 'TB-2611-0164', type: 'dispute', subject: 'Water damage after pipe repair', customer: 'Sachini Perera', organization: 'AquaFix Experts', amount: 12000, priority: 'high', status: 'investigating', opened: '2026-12-05', description: 'The repaired joint leaked overnight and damaged a cupboard.' },
  { id: 'DSP-1031', ref: 'TB-2611-0120', type: 'complaint', subject: 'Arrived 2 hours late without notice', customer: 'Chamara Wijesinghe', organization: 'BrightSpark Electric', amount: null, priority: 'low', status: 'open', opened: '2026-11-30', description: 'No call or message about the delay.' },
  { id: 'DSP-1024', ref: 'TB-2611-0071', type: 'dispute', subject: 'Double charged on card', customer: 'Ruwini Dissanayake', organization: 'CleanPro Services', amount: 6490, priority: 'medium', status: 'resolved', opened: '2026-11-18', description: 'Payment went through twice. Refund issued on 20 Nov.' },
]

export const platformCategories = [
  { id: 1, slug: 'deep-cleaning', name: 'Deep Cleaning', description: 'Home, office and post-construction cleaning', organizations: 48, services: 128, active: true },
  { id: 2, slug: 'plumbing', name: 'Plumbing', description: 'Leaks, blockages, fittings and water tanks', organizations: 35, services: 96, active: true },
  { id: 3, slug: 'electrical', name: 'Electrical', description: 'Wiring, inspections, solar and repairs', organizations: 31, services: 84, active: true },
  { id: 4, slug: 'gardening', name: 'Gardening', description: 'Landscaping, lawn care and tree work', organizations: 27, services: 72, active: true },
  { id: 5, slug: 'labour-moving', name: 'Labor & Moving', description: 'House shifting, loading and assembly', organizations: 25, services: 63, active: true },
  { id: 6, slug: 'pest-control', name: 'Pest Control', description: 'Termite, mosquito and rodent treatment', organizations: 0, services: 0, active: false },
]
