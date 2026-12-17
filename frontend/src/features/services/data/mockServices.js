// Placeholder data until the Django API exists.
// Replace with API calls in src/services/ when the backend is ready.
// Shapes loosely follow the `service_categories` and `services` tables.

export const categories = [
  { slug: 'deep-cleaning', name: 'Deep Cleaning', count: '128 services', color: 'var(--color-tint-mint)', icon: '✦' },
  { slug: 'plumbing', name: 'Plumbing', count: '96 services', color: 'var(--color-tint-sky)', icon: '◉' },
  { slug: 'electrical', name: 'Electrical', count: '84 services', color: 'var(--color-tint-sun)', icon: 'ϟ' },
  { slug: 'gardening', name: 'Gardening', count: '72 services', color: 'var(--color-tint-leaf)', icon: '♧' },
  { slug: 'labour-moving', name: 'Labor & Moving', count: '63 services', color: 'var(--color-tint-lilac)', icon: '◆' },
]

export const districts = ['Colombo', 'Gampaha', 'Kandy', 'Galle', 'Kurunegala', 'Matara']

// price: LKR starting price. availableInDays: 0 = today.
export const services = [
  { id: 1, name: 'Complete Home Deep Cleaning', company: 'CleanPro Services', category: 'deep-cleaning', location: 'Colombo', district: 'Colombo', rating: 4.9, reviews: 186, price: 8500, durationHrs: 5, availableInDays: 0, verified: true, featured: true, tag: 'Popular', color: 'mint' },
  { id: 2, name: 'Emergency Pipe Repair', company: 'AquaFix Experts', category: 'plumbing', location: 'Kandy', district: 'Kandy', rating: 4.8, reviews: 124, price: 3200, durationHrs: 2, availableInDays: 0, verified: true, featured: true, tag: 'Available today', color: 'blue' },
  { id: 3, name: 'Certified Electrician Visit', company: 'VoltLine Electrical', category: 'electrical', location: 'Gampaha', district: 'Gampaha', rating: 4.9, reviews: 211, price: 2800, durationHrs: 1.5, availableInDays: 1, verified: true, featured: true, tag: 'Top rated', color: 'yellow' },
  { id: 4, name: 'Office Floor & Carpet Cleaning', company: 'SparkleWorks Lanka', category: 'deep-cleaning', location: 'Nugegoda', district: 'Colombo', rating: 4.6, reviews: 74, price: 12000, durationHrs: 6, availableInDays: 3, verified: true, tag: 'Business', color: 'mint' },
  { id: 5, name: 'Move-out Apartment Cleaning', company: 'FreshNest Cleaners', category: 'deep-cleaning', location: 'Galle', district: 'Galle', rating: 4.4, reviews: 39, price: 6500, durationHrs: 4, availableInDays: 6, verified: false, tag: 'New', color: 'mint' },
  { id: 6, name: 'Bathroom Leak Detection & Fix', company: 'PipeLine Pros', category: 'plumbing', location: 'Negombo', district: 'Gampaha', rating: 4.7, reviews: 98, price: 4500, durationHrs: 3, availableInDays: 2, verified: true, tag: 'Top rated', color: 'blue' },
  { id: 7, name: 'Water Tank Installation', company: 'AquaFix Experts', category: 'plumbing', location: 'Peradeniya', district: 'Kandy', rating: 4.5, reviews: 41, price: 15000, durationHrs: 6, availableInDays: 9, verified: true, color: 'blue' },
  { id: 8, name: 'House Rewiring Inspection', company: 'BrightSpark Electric', category: 'electrical', location: 'Kurunegala', district: 'Kurunegala', rating: 4.3, reviews: 27, price: 5500, durationHrs: 3, availableInDays: 4, verified: false, color: 'yellow' },
  { id: 9, name: 'Solar Panel Maintenance', company: 'VoltLine Electrical', category: 'electrical', location: 'Colombo', district: 'Colombo', rating: 4.8, reviews: 66, price: 9500, durationHrs: 4, availableInDays: 0, verified: true, tag: 'Available today', color: 'yellow' },
  { id: 10, name: 'Garden Landscaping & Lawn Care', company: 'GreenThumb Gardens', category: 'gardening', location: 'Matara', district: 'Matara', rating: 4.7, reviews: 58, price: 7000, durationHrs: 5, availableInDays: 1, verified: true, tag: 'Popular', color: 'mint' },
  { id: 11, name: 'Tree Trimming & Removal', company: 'LeafLine Services', category: 'gardening', location: 'Kandy', district: 'Kandy', rating: 4.2, reviews: 19, price: 4000, durationHrs: 3, availableInDays: 5, verified: false, color: 'mint' },
  { id: 12, name: 'House Shifting (2-3 bedrooms)', company: 'MoveEasy Lanka', category: 'labour-moving', location: 'Colombo', district: 'Colombo', rating: 4.6, reviews: 112, price: 18000, durationHrs: 8, availableInDays: 2, verified: true, tag: 'Popular', color: 'blue' },
  { id: 13, name: 'Furniture Assembly & Loading', company: 'StrongHands Labour', category: 'labour-moving', location: 'Gampaha', district: 'Gampaha', rating: 4.4, reviews: 47, price: 3500, durationHrs: 2, availableInDays: 0, verified: true, tag: 'Available today', color: 'yellow' },
]
