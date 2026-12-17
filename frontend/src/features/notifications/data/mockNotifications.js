// Mirrors `notifications`, grouped by the demo user's role.
// type drives the icon: booking | job | payment | leave | system | review | alert

export const notificationsByRole = {
  customer: [
    { id: 1, type: 'job', title: 'New proposal received', body: 'FreshNest Cleaners sent a quote of Rs. 12,000 for "Clean 3-bedroom house after renovation".', time: '2026-12-16T16:20', read: false, to: '/customer/jobs/12' },
    { id: 2, type: 'booking', title: 'Your plumber is on the way', body: 'AquaFix Experts started job TB-2612-0038. Sunil Bandara is assigned.', time: '2026-12-17T12:45', read: false, to: '/customer/bookings/38' },
    { id: 3, type: 'payment', title: 'Invoice INV-2026-0142 is ready', body: 'VoltLine Electrical issued an invoice of Rs. 3,304. Due 24 Dec.', time: '2026-12-10T12:05', read: false, to: '/customer/payments' },
    { id: 4, type: 'booking', title: 'Team assigned to your booking', body: 'Kasun Silva and Dilini Fernando will clean your home on Sun, 20 Dec.', time: '2026-12-15T09:10', read: true, to: '/customer/bookings/41' },
    { id: 5, type: 'review', title: 'How was MoveEasy Lanka?', body: 'Thanks for your review of House Shifting.', time: '2026-11-29T19:00', read: true },
  ],
  org_manager: [
    { id: 11, type: 'booking', title: 'New booking request', body: 'Chamara Wijesinghe requested Kitchen Deep Clean on Sat, 19 Dec.', time: '2026-12-17T08:12', read: false, to: '/org/requests' },
    { id: 12, type: 'leave', title: 'Leave request from Tharushi Gamage', body: 'Sick leave, 18–19 Dec (2 days).', time: '2026-12-17T07:30', read: false, to: '/org/leave' },
    { id: 13, type: 'alert', title: 'Scheduling conflict', body: 'TB-2612-0047 on Fri, 18 Dec has no team yet and 2 employees are unavailable.', time: '2026-12-16T18:00', read: false, to: '/org/jobs/47' },
    { id: 14, type: 'job', title: 'New job posting matches your services', body: '"Office deep clean (2 floors, 40 desks)" in Colombo 02 — budget Rs. 40,000.', time: '2026-12-16T14:30', read: true, to: '/org/requests' },
    { id: 15, type: 'payment', title: 'Payment received', body: 'Tharindu Jayawardena paid INV-2026-0151 (Rs. 10,030).', time: '2026-12-12T16:41', read: true, to: '/org/finance' },
  ],
  employee: [
    { id: 21, type: 'job', title: 'New assignment', body: 'You are assigned to TB-2612-0041 (Complete Home Deep Cleaning) on Sun, 20 Dec, 9:30 AM.', time: '2026-12-15T09:10', read: false, to: '/employee/jobs' },
    { id: 22, type: 'leave', title: 'Leave request received', body: 'Your annual leave for 31 Dec – 2 Jan is awaiting approval.', time: '2026-12-15T11:00', read: true, to: '/employee/leave' },
    { id: 23, type: 'payment', title: 'November salary paid', body: 'Rs. 105,248 was transferred to your account.', time: '2026-12-05T10:00', read: true, to: '/employee/payments' },
  ],
  admin: [
    { id: 31, type: 'system', title: 'New organization awaiting verification', body: 'FreshNest Cleaners submitted 3 documents.', time: '2026-12-16T10:20', read: false, to: '/admin/organizations/5' },
    { id: 32, type: 'alert', title: 'High-priority dispute opened', body: 'DSP-1042: Kavindi Herath vs SparkleWorks Lanka (Rs. 4,500).', time: '2026-12-16T09:02', read: false, to: '/admin/disputes' },
    { id: 33, type: 'payment', title: 'Failed payment spike', body: '6 card payments failed in the last hour.', time: '2026-12-15T21:15', read: true, to: '/admin/transactions' },
  ],
}
