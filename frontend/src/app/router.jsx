import { createBrowserRouter } from 'react-router'
import DashboardLayout from '@/components/layout/DashboardLayout'
import MainLayout from '@/components/layout/MainLayout'
import FindServicePage from '@/pages/find-service/FindServicePage'
import HomePage from '@/pages/home/HomePage'
import NotFoundPage from '@/pages/not-found/NotFoundPage'

// Code-split a page: the module is downloaded the first time its route is visited.
const page = (load) => ({ lazy: async () => ({ Component: (await load()).default }) })

// Pages every signed-in role has (notifications, profile).
const sharedRoutes = [
  { path: 'notifications', ...page(() => import('@/pages/shared/NotificationsPage')) },
  { path: 'profile', ...page(() => import('@/pages/shared/ProfileSettingsPage')) },
]

export const router = createBrowserRouter([
  // Public site
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <FindServicePage /> },
      { path: '/services/:serviceId/book', ...page(() => import('@/pages/booking/BookServicePage')) },
      { path: '/organizations/:orgId', ...page(() => import('@/pages/organization-profile/OrganizationProfilePage')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },

  // Authentication (full-screen, no header/footer)
  { path: '/login', ...page(() => import('@/pages/auth/LoginPage')) },
  { path: '/register', ...page(() => import('@/pages/auth/RegisterPage')) },
  { path: '/register/organization', ...page(() => import('@/pages/auth/RegisterOrganizationPage')) },

  // Customer
  {
    path: '/customer',
    element: <DashboardLayout role="customer" />,
    children: [
      { index: true, ...page(() => import('@/pages/customer/CustomerDashboardPage')) },
      { path: 'bookings', ...page(() => import('@/pages/customer/CustomerBookingsPage')) },
      { path: 'bookings/:bookingId', ...page(() => import('@/pages/customer/BookingDetailPage')) },
      { path: 'jobs', ...page(() => import('@/pages/customer/CustomerJobsPage')) },
      { path: 'jobs/new', ...page(() => import('@/pages/customer/PostJobPage')) },
      { path: 'jobs/:jobId', ...page(() => import('@/pages/customer/JobPostingDetailPage')) },
      { path: 'payments', ...page(() => import('@/pages/customer/CustomerPaymentsPage')) },
      ...sharedRoutes,
    ],
  },

  // Organization manager
  {
    path: '/org',
    element: <DashboardLayout role="org_manager" />,
    children: [
      { index: true, ...page(() => import('@/pages/org/OrgDashboardPage')) },
      { path: 'requests', ...page(() => import('@/pages/org/OrgRequestsPage')) },
      { path: 'jobs', ...page(() => import('@/pages/org/OrgJobsPage')) },
      { path: 'jobs/:jobId', ...page(() => import('@/pages/org/OrgJobDetailPage')) },
      { path: 'employees', ...page(() => import('@/pages/org/EmployeesPage')) },
      { path: 'employees/:employeeId', ...page(() => import('@/pages/org/EmployeeDetailPage')) },
      { path: 'schedule', ...page(() => import('@/pages/org/SchedulePage')) },
      { path: 'leave', ...page(() => import('@/pages/org/LeavePage')) },
      { path: 'attendance', ...page(() => import('@/pages/org/AttendancePage')) },
      { path: 'services', ...page(() => import('@/pages/org/OrgServicesPage')) },
      { path: 'finance', ...page(() => import('@/pages/org/FinancePage')) },
      { path: 'reports', ...page(() => import('@/pages/org/ReportsPage')) },
      { path: 'profile', ...page(() => import('@/pages/org/OrgProfilePage')) },
      { path: 'notifications', ...page(() => import('@/pages/shared/NotificationsPage')) },
      { path: 'account', ...page(() => import('@/pages/shared/ProfileSettingsPage')) },
    ],
  },

  // Employee
  {
    path: '/employee',
    element: <DashboardLayout role="employee" />,
    children: [
      { index: true, ...page(() => import('@/pages/employee/EmployeeDashboardPage')) },
      { path: 'jobs', ...page(() => import('@/pages/employee/EmployeeJobsPage')) },
      { path: 'schedule', ...page(() => import('@/pages/employee/EmployeeSchedulePage')) },
      { path: 'leave', ...page(() => import('@/pages/employee/EmployeeLeavePage')) },
      { path: 'payments', ...page(() => import('@/pages/employee/EmployeePaymentsPage')) },
      ...sharedRoutes,
    ],
  },

  // Platform administrator
  {
    path: '/admin',
    element: <DashboardLayout role="admin" />,
    children: [
      { index: true, ...page(() => import('@/pages/admin/AdminDashboardPage')) },
      { path: 'organizations', ...page(() => import('@/pages/admin/AdminOrganizationsPage')) },
      { path: 'organizations/:orgId', ...page(() => import('@/pages/admin/AdminOrganizationReviewPage')) },
      { path: 'users', ...page(() => import('@/pages/admin/AdminUsersPage')) },
      { path: 'categories', ...page(() => import('@/pages/admin/AdminCategoriesPage')) },
      { path: 'disputes', ...page(() => import('@/pages/admin/AdminDisputesPage')) },
      { path: 'transactions', ...page(() => import('@/pages/admin/AdminTransactionsPage')) },
      ...sharedRoutes,
    ],
  },
])
