// Sidebar navigation per role (users.role). `end` = exact match for index routes.

export const navigation = {
  customer: [
    {
      items: [
        { to: '/customer', label: 'Overview', icon: 'grid', end: true },
        { to: '/customer/bookings', label: 'My bookings', icon: 'calendar' },
        { to: '/customer/jobs', label: 'Job posts', icon: 'briefcase' },
        { to: '/customer/payments', label: 'Payments', icon: 'wallet' },
      ],
    },
    {
      title: 'Account',
      items: [
        { to: '/customer/notifications', label: 'Notifications', icon: 'bell', badge: 3 },
        { to: '/customer/profile', label: 'Profile & settings', icon: 'user' },
      ],
    },
  ],
  org_manager: [
    {
      items: [
        { to: '/org', label: 'Dashboard', icon: 'grid', end: true },
        { to: '/org/requests', label: 'Requests & quotes', icon: 'inbox', badge: 4 },
        { to: '/org/jobs', label: 'Jobs', icon: 'briefcase' },
      ],
    },
    {
      title: 'Workforce',
      items: [
        { to: '/org/employees', label: 'Employees', icon: 'users' },
        { to: '/org/schedule', label: 'Shift schedule', icon: 'calendar' },
        { to: '/org/leave', label: 'Leave requests', icon: 'clipboard', badge: 3 },
        { to: '/org/attendance', label: 'Attendance', icon: 'clock' },
      ],
    },
    {
      title: 'Business',
      items: [
        { to: '/org/services', label: 'Services & pricing', icon: 'tag' },
        { to: '/org/finance', label: 'Invoices & payments', icon: 'wallet' },
        { to: '/org/reports', label: 'Reports', icon: 'chart' },
        { to: '/org/profile', label: 'Organization profile', icon: 'building' },
        { to: '/org/notifications', label: 'Notifications', icon: 'bell', badge: 3 },
        { to: '/org/account', label: 'My account', icon: 'user' },
      ],
    },
  ],
  employee: [
    {
      items: [
        { to: '/employee', label: 'Today', icon: 'grid', end: true },
        { to: '/employee/jobs', label: 'My jobs', icon: 'briefcase' },
        { to: '/employee/schedule', label: 'My schedule', icon: 'calendar' },
        { to: '/employee/leave', label: 'Leave & availability', icon: 'clipboard' },
        { to: '/employee/payments', label: 'Payslips', icon: 'wallet' },
      ],
    },
    {
      title: 'Account',
      items: [
        { to: '/employee/notifications', label: 'Notifications', icon: 'bell', badge: 1 },
        { to: '/employee/profile', label: 'Profile', icon: 'user' },
      ],
    },
  ],
  admin: [
    {
      items: [
        { to: '/admin', label: 'Dashboard', icon: 'grid', end: true },
        { to: '/admin/organizations', label: 'Organizations', icon: 'building', badge: 2 },
        { to: '/admin/users', label: 'Users', icon: 'users' },
        { to: '/admin/categories', label: 'Service categories', icon: 'tag' },
      ],
    },
    {
      title: 'Monitoring',
      items: [
        { to: '/admin/disputes', label: 'Complaints & disputes', icon: 'alert', badge: 4 },
        { to: '/admin/transactions', label: 'Transactions', icon: 'receipt' },
        { to: '/admin/notifications', label: 'Notifications', icon: 'bell', badge: 2 },
      ],
    },
  ],
}

// Base path per role, used for shared pages (notifications, profile).
export const roleBase = { customer: '/customer', org_manager: '/org', employee: '/employee', admin: '/admin' }
