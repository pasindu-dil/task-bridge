// Mirrors `organizations`, `organization_documents` and `reviews`.

export const organizations = [
  { id: 1, name: 'CleanPro Services', categories: ['deep-cleaning'], city: 'Colombo 05', district: 'Colombo', rating: 4.9, reviews: 186, status: 'verified', since: 2019, employees: 8, jobsCompleted: 1240, responseTime: '~1 hr', regNo: 'PV 00123456', phone: '+94 11 250 1001', email: 'hello@cleanpro.lk', description: 'Professional home and office deep cleaning teams across the Western Province. Eco-friendly products, trained staff and a satisfaction guarantee on every job.', areas: ['Colombo', 'Gampaha', 'Kalutara'] },
  { id: 2, name: 'AquaFix Experts', categories: ['plumbing'], city: 'Kandy', district: 'Kandy', rating: 4.8, reviews: 124, status: 'verified', since: 2017, employees: 12, jobsCompleted: 980, responseTime: '~30 min', regNo: 'PV 00098211', phone: '+94 81 223 4400', email: 'service@aquafix.lk', description: 'Emergency and planned plumbing: leaks, blockages, water tanks and bathroom fittings.', areas: ['Kandy', 'Matale'] },
  { id: 3, name: 'VoltLine Electrical', categories: ['electrical'], city: 'Gampaha', district: 'Gampaha', rating: 4.9, reviews: 211, status: 'verified', since: 2016, employees: 15, jobsCompleted: 1530, responseTime: '~1 hr', regNo: 'PV 00087654', phone: '+94 33 222 9090', email: 'info@voltline.lk', description: 'Certified electricians for wiring, inspections, solar maintenance and fault finding.', areas: ['Gampaha', 'Colombo'] },
  { id: 4, name: 'SparkleWorks Lanka', categories: ['deep-cleaning'], city: 'Nugegoda', district: 'Colombo', rating: 4.6, reviews: 74, status: 'verified', since: 2021, employees: 9, jobsCompleted: 410, responseTime: '~2 hrs', regNo: 'PV 00145566', phone: '+94 11 281 7788', email: 'book@sparkleworks.lk', description: 'Office, carpet and floor care specialists.', areas: ['Colombo'] },
  { id: 5, name: 'FreshNest Cleaners', categories: ['deep-cleaning'], city: 'Galle', district: 'Galle', rating: 4.4, reviews: 39, status: 'pending', since: 2024, employees: 5, jobsCompleted: 96, responseTime: '~3 hrs', regNo: 'PV 00201933', phone: '+94 91 224 1122', email: 'freshnest@gmail.com', description: 'Move-in and move-out cleaning in the Southern Province.', areas: ['Galle', 'Matara'] },
  { id: 6, name: 'PipeLine Pros', categories: ['plumbing'], city: 'Negombo', district: 'Gampaha', rating: 4.7, reviews: 98, status: 'verified', since: 2018, employees: 10, jobsCompleted: 720, responseTime: '~1 hr', regNo: 'PV 00110022', phone: '+94 31 223 5566', email: 'jobs@pipelinepros.lk', description: 'Leak detection, bathroom and kitchen plumbing.', areas: ['Gampaha', 'Colombo'] },
  { id: 7, name: 'BrightSpark Electric', categories: ['electrical'], city: 'Kurunegala', district: 'Kurunegala', rating: 4.3, reviews: 27, status: 'pending', since: 2025, employees: 4, jobsCompleted: 58, responseTime: '~4 hrs', regNo: 'PV 00215570', phone: '+94 37 222 4545', email: 'brightspark@gmail.com', description: 'Residential rewiring and inspections.', areas: ['Kurunegala'] },
  { id: 8, name: 'GreenThumb Gardens', categories: ['gardening'], city: 'Matara', district: 'Matara', rating: 4.7, reviews: 58, status: 'verified', since: 2020, employees: 7, jobsCompleted: 365, responseTime: '~2 hrs', regNo: 'PV 00133890', phone: '+94 41 222 7788', email: 'hello@greenthumb.lk', description: 'Landscaping, lawn care and garden maintenance plans.', areas: ['Matara', 'Galle'] },
  { id: 9, name: 'LeafLine Services', categories: ['gardening'], city: 'Kandy', district: 'Kandy', rating: 4.2, reviews: 19, status: 'suspended', since: 2023, employees: 3, jobsCompleted: 44, responseTime: '~5 hrs', regNo: 'PV 00188731', phone: '+94 81 224 6600', email: 'leafline@gmail.com', description: 'Tree trimming and removal.', areas: ['Kandy'] },
  { id: 10, name: 'MoveEasy Lanka', categories: ['labour-moving'], city: 'Colombo 10', district: 'Colombo', rating: 4.6, reviews: 112, status: 'verified', since: 2018, employees: 20, jobsCompleted: 1105, responseTime: '~1 hr', regNo: 'PV 00105544', phone: '+94 11 269 3030', email: 'move@moveeasy.lk', description: 'House and office shifting with trained crews and covered trucks.', areas: ['Colombo', 'Gampaha', 'Kalutara'] },
  { id: 11, name: 'StrongHands Labour', categories: ['labour-moving'], city: 'Gampaha', district: 'Gampaha', rating: 4.4, reviews: 47, status: 'verified', since: 2022, employees: 14, jobsCompleted: 290, responseTime: '~2 hrs', regNo: 'PV 00167721', phone: '+94 33 223 1188', email: 'stronghands@gmail.com', description: 'Loading, assembly and general labour on demand.', areas: ['Gampaha'] },
]

export const getOrganization = (id) => organizations.find((org) => org.id === Number(id))
export const findOrganizationByName = (name) => organizations.find((org) => org.name === name)

export const organizationReviews = [
  { id: 1, organizationId: 1, customer: 'Tharindu Jayawardena', rating: 5, date: '2026-12-13', service: 'Complete Home Deep Cleaning', comment: 'The team arrived on time and the house was spotless. Kasun and Dilini were very professional.' },
  { id: 2, organizationId: 1, customer: 'Malini Gunawardena', rating: 5, date: '2026-12-02', service: 'Sofa & Carpet Shampooing', comment: 'Our old sofa looks new again. Will book again before Avurudu.' },
  { id: 3, organizationId: 1, customer: 'Ruwini Dissanayake', rating: 4, date: '2026-11-21', service: 'Kitchen Deep Clean', comment: 'Great result, but they arrived about 20 minutes late.' },
  { id: 4, organizationId: 1, customer: 'Ashan de Silva', rating: 5, date: '2026-11-09', service: 'Post-construction Cleaning', comment: 'Handled a lot of dust and paint marks after our renovation. Excellent value.' },
  { id: 5, organizationId: 3, customer: 'Nimal Perera', rating: 5, date: '2026-12-11', service: 'Certified Electrician Visit', comment: 'Quick diagnosis and fixed the tripping breaker in an hour.' },
  { id: 6, organizationId: 10, customer: 'Nimal Perera', rating: 4, date: '2026-11-29', service: 'House Shifting (2-3 bedrooms)', comment: 'Careful with furniture. Truck was a bit small, needed two trips.' },
]

// organization_documents for the admin verification queue
export const organizationDocuments = {
  5: [
    { id: 51, type: 'Business registration certificate', file: 'BR_FreshNest.pdf', size: '1.2 MB', status: 'pending' },
    { id: 52, type: 'Owner NIC (front & back)', file: 'NIC_Owner.jpg', size: '840 KB', status: 'pending' },
    { id: 53, type: 'Proof of address', file: 'Utility_Bill_Nov.pdf', size: '410 KB', status: 'pending' },
  ],
  7: [
    { id: 71, type: 'Business registration certificate', file: 'BR_BrightSpark.pdf', size: '980 KB', status: 'approved' },
    { id: 72, type: 'Electrician licence (NVQ L4)', file: 'NVQ_Licence.pdf', size: '1.5 MB', status: 'pending' },
    { id: 73, type: 'Owner NIC (front & back)', file: 'NIC_Scan.pdf', size: '620 KB', status: 'rejected' },
  ],
}
