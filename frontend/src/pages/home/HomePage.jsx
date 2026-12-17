import { useState } from 'react'
import { useNavigate } from 'react-router'
import ServiceDetailsModal from '@/features/services/components/ServiceDetailsModal'
import { categories, services } from '@/features/services/data/mockServices'
import BusinessSection from './sections/BusinessSection'
import CategorySection from './sections/CategorySection'
import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import PopularServicesSection from './sections/PopularServicesSection'

const featuredServices = services.filter((service) => service.featured)

export default function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [selectedService, setSelectedService] = useState(null)

  const runSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set('q', search.trim())
    if (location.trim()) params.set('location', location.trim())
    navigate(`/services${params.size ? `?${params}` : ''}`)
  }

  return (
    <>
      <HeroSection
        search={search}
        location={location}
        onSearchChange={setSearch}
        onLocationChange={setLocation}
        onSearch={runSearch}
      />
      <CategorySection
        categories={categories}
        onSelect={(category) => navigate(`/services?category=${category.slug}`)}
      />
      <PopularServicesSection services={featuredServices} onViewService={setSelectedService} />
      <HowItWorksSection />
      <BusinessSection onRegister={() => navigate('/register/organization')} />

      {selectedService && (
        <ServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequest={(service) => navigate(`/services/${service.id}/book`)}
        />
      )}
    </>
  )
}
