// Demo accounts for each role (users.role) until real authentication exists.

export const ROLES = {
  customer: { label: 'Customer', home: '/customer' },
  org_manager: { label: 'Organization manager', home: '/org' },
  employee: { label: 'Employee', home: '/employee' },
  admin: { label: 'Administrator', home: '/admin' },
}

export const demoUsers = {
  customer: { id: 101, name: 'Nimal Perera', email: 'nimal.perera@example.lk', phone: '+94 77 123 4567', city: 'Dehiwala', district: 'Colombo' },
  org_manager: { id: 201, name: 'Ruwan Jayasinghe', email: 'ruwan@cleanpro.lk', phone: '+94 71 555 0101', organizationId: 1, organization: 'CleanPro Services' },
  employee: { id: 301, employeeId: 1, name: 'Kasun Silva', email: 'kasun.silva@cleanpro.lk', phone: '+94 76 222 3344', organization: 'CleanPro Services' },
  admin: { id: 1, name: 'Ishara Wickramasinghe', email: 'admin@taskbridge.lk', phone: '+94 11 234 5678' },
}
