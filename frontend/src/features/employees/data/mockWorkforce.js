// Demo organization's workforce. Mirrors `employees`, `employee_skills`, `shifts`,
// `leave_requests`, `attendance_records`, `employee_availability`, `employee_payments`.

export const employees = [
  { id: 1, name: 'Kasun Silva', title: 'Team Lead', phone: '+94 76 222 3344', email: 'kasun.silva@cleanpro.lk', nic: '199012345678', categories: ['deep-cleaning'], skills: ['Deep cleaning', 'Carpet care', 'Team lead'], status: 'active', rating: 4.9, jobsCompleted: 312, activeJobs: 1, hoursThisWeek: 34, hourlyRate: 650, joined: '2019-06-01', district: 'Colombo' },
  { id: 2, name: 'Dilini Fernando', title: 'Senior Cleaner', phone: '+94 77 845 1290', email: 'dilini.f@cleanpro.lk', nic: '199356781234', categories: ['deep-cleaning'], skills: ['Deep cleaning', 'Kitchen'], status: 'active', rating: 4.8, jobsCompleted: 241, activeJobs: 1, hoursThisWeek: 30, hourlyRate: 600, joined: '2020-02-15', district: 'Colombo' },
  { id: 3, name: 'Nuwan Perera', title: 'Cleaner', phone: '+94 71 330 2211', email: 'nuwan.p@cleanpro.lk', nic: '199578904561', categories: ['deep-cleaning'], skills: ['Post-construction', 'Deep cleaning'], status: 'active', rating: 4.6, jobsCompleted: 156, activeJobs: 1, hoursThisWeek: 38, hourlyRate: 520, joined: '2021-08-10', district: 'Gampaha' },
  { id: 4, name: 'Sanduni Wijeratne', title: 'Cleaner', phone: '+94 75 901 4432', email: 'sanduni.w@cleanpro.lk', nic: '199845670912', categories: ['deep-cleaning'], skills: ['Post-construction', 'Window cleaning'], status: 'active', rating: 4.7, jobsCompleted: 133, activeJobs: 1, hoursThisWeek: 36, hourlyRate: 520, joined: '2022-01-05', district: 'Colombo' },
  { id: 5, name: 'Pradeep Kumara', title: 'Upholstery Specialist', phone: '+94 78 610 7788', email: 'pradeep.k@cleanpro.lk', nic: '198934561278', categories: ['deep-cleaning'], skills: ['Carpet care', 'Upholstery'], status: 'active', rating: 4.5, jobsCompleted: 98, activeJobs: 0, hoursThisWeek: 22, hourlyRate: 560, joined: '2022-07-19', district: 'Colombo' },
  { id: 6, name: 'Hiruni Madushani', title: 'Senior Cleaner', phone: '+94 77 220 6655', email: 'hiruni.m@cleanpro.lk', nic: '199667812345', categories: ['deep-cleaning'], skills: ['Kitchen', 'Deep cleaning'], status: 'on_leave', rating: 4.8, jobsCompleted: 175, activeJobs: 0, hoursThisWeek: 8, hourlyRate: 600, joined: '2020-11-02', district: 'Colombo' },
  { id: 7, name: 'Chathura Senanayake', title: 'Driver & Helper', phone: '+94 72 118 9090', email: 'chathura.s@cleanpro.lk', nic: '199123459876', categories: ['deep-cleaning', 'labour-moving'], skills: ['Equipment', 'Move-in/out'], status: 'active', rating: 4.4, jobsCompleted: 88, activeJobs: 0, hoursThisWeek: 26, hourlyRate: 480, joined: '2023-03-14', district: 'Gampaha' },
  { id: 8, name: 'Tharushi Gamage', title: 'Junior Cleaner', phone: '+94 76 554 3321', email: 'tharushi.g@cleanpro.lk', nic: '200245671234', categories: ['deep-cleaning'], skills: ['Deep cleaning'], status: 'active', rating: 4.3, jobsCompleted: 41, activeJobs: 0, hoursThisWeek: 18, hourlyRate: 450, joined: '2025-09-01', district: 'Colombo' },
]

export const getEmployee = (id) => employees.find((e) => e.id === Number(id))

// Week of Mon 14 Dec – Sun 20 Dec 2026.
export const WEEK_DAYS = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20']
export const TODAY = '2026-12-17'

// Shift codes: M = morning 08:00–16:00, A = afternoon 12:00–20:00, O = off, L = approved leave.
export const SHIFT_TYPES = {
  M: { label: 'Morning', time: '08:00 – 16:00', className: 'bg-brand-50 text-brand-600 border-brand-300' },
  A: { label: 'Afternoon', time: '12:00 – 20:00', className: 'bg-info-50 text-info-600 border-info-500/30' },
  O: { label: 'Off', time: '', className: 'bg-surface-muted text-faint border-line' },
  L: { label: 'Leave', time: '', className: 'bg-warning-50 text-warning-600 border-warning-500/30' },
}

export const rota = {
  1: ['M', 'M', 'M', 'M', 'M', 'M', 'O'],
  2: ['M', 'M', 'O', 'M', 'M', 'A', 'M'],
  3: ['A', 'A', 'M', 'M', 'M', 'O', 'O'],
  4: ['A', 'O', 'M', 'M', 'A', 'A', 'O'],
  5: ['O', 'M', 'M', 'O', 'A', 'A', 'M'],
  6: ['M', 'L', 'L', 'L', 'L', 'O', 'O'],
  7: ['M', 'M', 'A', 'O', 'M', 'M', 'O'],
  8: ['O', 'A', 'A', 'A', 'O', 'M', 'M'],
}

// Jobs placed on the rota (shown inside shift cells).
export const shiftJobs = [
  { employeeId: 1, date: '2026-12-20', ref: 'TB-2612-0041', label: 'Deep cleaning · Dehiwala' },
  { employeeId: 2, date: '2026-12-20', ref: 'TB-2612-0041', label: 'Deep cleaning · Dehiwala' },
  { employeeId: 3, date: '2026-12-17', ref: 'TB-2612-0039', label: 'Post-construction · Kiribathgoda' },
  { employeeId: 4, date: '2026-12-17', ref: 'TB-2612-0039', label: 'Post-construction · Kiribathgoda' },
  { employeeId: 5, date: '2026-12-16', ref: 'TB-2612-0035', label: 'Sofa shampoo · Mt Lavinia' },
  { employeeId: 1, date: '2026-12-12', ref: 'TB-2612-0031', label: 'Deep cleaning · Colombo 09' },
]

export const leaveRequests = [
  { id: 1, employeeId: 6, type: 'Annual', from: '2026-12-15', to: '2026-12-18', days: 4, reason: 'Family wedding in Kurunegala.', status: 'approved', submitted: '2026-12-01' },
  { id: 2, employeeId: 3, type: 'Casual', from: '2026-12-24', to: '2026-12-24', days: 1, reason: 'Personal matter.', status: 'pending', submitted: '2026-12-16' },
  { id: 3, employeeId: 8, type: 'Sick', from: '2026-12-18', to: '2026-12-19', days: 2, reason: 'Fever, medical certificate attached.', status: 'pending', submitted: '2026-12-17' },
  { id: 4, employeeId: 1, type: 'Annual', from: '2026-12-31', to: '2027-01-02', days: 3, reason: 'New year holiday with family.', status: 'pending', submitted: '2026-12-15' },
  { id: 5, employeeId: 5, type: 'Casual', from: '2026-12-05', to: '2026-12-05', days: 1, reason: 'Bank work.', status: 'approved', submitted: '2026-12-02' },
  { id: 6, employeeId: 7, type: 'Annual', from: '2026-12-22', to: '2026-12-26', days: 5, reason: 'Trip to Jaffna.', status: 'rejected', submitted: '2026-12-10' },
]

export const leaveBalances = { Annual: { used: 6, total: 14 }, Casual: { used: 3, total: 7 }, Sick: { used: 1, total: 7 } }

export const attendanceToday = [
  { employeeId: 1, checkIn: '07:52', checkOut: null, status: 'present', location: 'Office' },
  { employeeId: 2, checkIn: '07:58', checkOut: null, status: 'present', location: 'Office' },
  { employeeId: 3, checkIn: '07:45', checkOut: null, status: 'present', location: 'Kiribathgoda site' },
  { employeeId: 4, checkIn: '08:21', checkOut: null, status: 'late', location: 'Kiribathgoda site' },
  { employeeId: 5, checkIn: null, checkOut: null, status: 'off', location: '' },
  { employeeId: 6, checkIn: null, checkOut: null, status: 'on_leave', location: '' },
  { employeeId: 7, checkIn: null, checkOut: null, status: 'off', location: '' },
  { employeeId: 8, checkIn: null, checkOut: null, status: 'absent', location: '' },
]

// Demo employee's (Kasun) own attendance history.
export const myAttendance = [
  { date: '2026-12-16', checkIn: '07:55', checkOut: '16:10', hours: 8.25, status: 'present' },
  { date: '2026-12-15', checkIn: '07:49', checkOut: '16:02', hours: 8.2, status: 'present' },
  { date: '2026-12-14', checkIn: '08:12', checkOut: '16:05', hours: 7.9, status: 'late' },
  { date: '2026-12-12', checkIn: '07:58', checkOut: '15:40', hours: 7.7, status: 'present' },
  { date: '2026-12-11', checkIn: '07:50', checkOut: '16:00', hours: 8.2, status: 'present' },
]

export const availability = [
  { day: 'Monday', available: true, from: '07:00', to: '17:00' },
  { day: 'Tuesday', available: true, from: '07:00', to: '17:00' },
  { day: 'Wednesday', available: true, from: '07:00', to: '17:00' },
  { day: 'Thursday', available: true, from: '07:00', to: '17:00' },
  { day: 'Friday', available: true, from: '07:00', to: '17:00' },
  { day: 'Saturday', available: true, from: '08:00', to: '13:00' },
  { day: 'Sunday', available: false, from: '', to: '' },
]

export const employeePayments = [
  { id: 1, employeeId: 1, period: 'Nov 2026', hours: 176, gross: 114400, deductions: 9152, net: 105248, status: 'paid', paidOn: '2026-12-05' },
  { id: 2, employeeId: 1, period: 'Oct 2026', hours: 184, gross: 119600, deductions: 9568, net: 110032, status: 'paid', paidOn: '2026-11-05' },
  { id: 3, employeeId: 1, period: 'Sep 2026', hours: 170, gross: 110500, deductions: 8840, net: 101660, status: 'paid', paidOn: '2026-10-05' },
  { id: 4, employeeId: 2, period: 'Nov 2026', hours: 168, gross: 100800, deductions: 8064, net: 92736, status: 'paid', paidOn: '2026-12-05' },
  { id: 5, employeeId: 3, period: 'Nov 2026', hours: 180, gross: 93600, deductions: 7488, net: 86112, status: 'paid', paidOn: '2026-12-05' },
  { id: 6, employeeId: 4, period: 'Nov 2026', hours: 172, gross: 89440, deductions: 7155, net: 82285, status: 'pending', paidOn: null },
  { id: 7, employeeId: 5, period: 'Nov 2026', hours: 150, gross: 84000, deductions: 6720, net: 77280, status: 'pending', paidOn: null },
]
