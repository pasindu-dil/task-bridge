// Mirrors `job_postings` and `proposals`.

export const jobPostings = [
  {
    id: 12, ref: 'JP-2612-0012', customerId: 101, customer: 'Nimal Perera', title: 'Clean 3-bedroom house after renovation', category: 'deep-cleaning',
    description: 'We just finished painting and tiling. Need a full clean: dust on all surfaces, paint marks on floor tiles and windows, two bathrooms and the kitchen.',
    address: '24/3 Galle Road', city: 'Dehiwala', district: 'Colombo', date: '2026-12-22', time: '08:00', budget: 15000, employeesRequired: 3, status: 'open', createdAt: '2026-12-15', attachments: ['living-room.jpg', 'kitchen.jpg'],
    proposals: [
      { id: 1, organizationId: 1, organization: 'CleanPro Services', price: 14500, durationHrs: 6, rating: 4.9, reviews: 186, verified: true, status: 'submitted', submittedAt: '2026-12-15', message: 'Our post-construction team of 3 can finish in one day. Price includes paint-mark removal and all equipment.' },
      { id: 2, organizationId: 4, organization: 'SparkleWorks Lanka', price: 13800, durationHrs: 7, rating: 4.6, reviews: 74, verified: true, status: 'submitted', submittedAt: '2026-12-16', message: 'We specialise in floor and window care. Can start at 8 AM sharp.' },
      { id: 3, organizationId: 5, organization: 'FreshNest Cleaners', price: 12000, durationHrs: 8, rating: 4.4, reviews: 39, verified: false, status: 'submitted', submittedAt: '2026-12-16', message: 'Lowest price, 3 cleaners, own supplies.' },
    ],
  },
  {
    id: 9, ref: 'JP-2612-0009', customerId: 101, customer: 'Nimal Perera', title: 'Fix leaking roof gutter and downpipes', category: 'plumbing',
    description: 'Gutter overflows during heavy rain and one downpipe is cracked.', address: '24/3 Galle Road', city: 'Dehiwala', district: 'Colombo', date: '2026-12-19', time: '09:00', budget: 6000, employeesRequired: 2, status: 'accepted', awardedTo: 'PipeLine Pros', createdAt: '2026-12-09', attachments: [],
    proposals: [
      { id: 4, organizationId: 6, organization: 'PipeLine Pros', price: 5800, durationHrs: 4, rating: 4.7, reviews: 98, verified: true, status: 'accepted', submittedAt: '2026-12-10', message: 'Includes a new PVC downpipe section.' },
      { id: 5, organizationId: 2, organization: 'AquaFix Experts', price: 6500, durationHrs: 3, rating: 4.8, reviews: 124, verified: true, status: 'rejected', submittedAt: '2026-12-10', message: '' },
    ],
  },
  {
    id: 4, ref: 'JP-2611-0031', customerId: 101, customer: 'Nimal Perera', title: 'Garden cleanup and hedge trimming', category: 'gardening',
    description: 'Overgrown hedges and fallen leaves around the house.', address: '24/3 Galle Road', city: 'Dehiwala', district: 'Colombo', date: '2026-11-15', time: '07:30', budget: 5000, employeesRequired: 2, status: 'closed', awardedTo: 'GreenThumb Gardens', createdAt: '2026-11-08', attachments: [],
    proposals: [{ id: 6, organizationId: 8, organization: 'GreenThumb Gardens', price: 4800, durationHrs: 4, rating: 4.7, reviews: 58, verified: true, status: 'accepted', submittedAt: '2026-11-09', message: '' }],
  },

  // Open postings from other customers (visible to organizations for quoting)
  { id: 14, ref: 'JP-2612-0014', customerId: 108, customer: 'Kavindi Herath', title: 'Office deep clean (2 floors, 40 desks)', category: 'deep-cleaning', description: 'Year-end office clean including carpets, pantry and washrooms. Must be done on a Saturday.', address: 'No. 45, Union Place', city: 'Colombo 02', district: 'Colombo', date: '2026-12-26', time: '07:00', budget: 40000, employeesRequired: 5, status: 'open', createdAt: '2026-12-16', attachments: ['floor-plan.pdf'], proposals: [] },
  { id: 15, ref: 'JP-2612-0015', customerId: 109, customer: 'Ravindu Senaratne', title: 'Clean apartment before move-in', category: 'deep-cleaning', description: 'Empty 2-bedroom apartment, needs a full clean before we move in.', address: 'Havelock City', city: 'Colombo 05', district: 'Colombo', date: '2026-12-21', time: '10:00', budget: 9000, employeesRequired: 2, status: 'open', createdAt: '2026-12-17', attachments: [], proposals: [] },
]

export const getJobPosting = (id) => jobPostings.find((j) => j.id === Number(id))
export const customerJobPostings = (customerId) => jobPostings.filter((j) => j.customerId === customerId)
