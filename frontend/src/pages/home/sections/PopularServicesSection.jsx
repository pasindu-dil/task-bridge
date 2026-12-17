import Button from '@/components/ui/Button'
import ServiceCard from '@/features/services/components/ServiceCard'
import SectionHeading from './SectionHeading'

export default function PopularServicesSection({ services, onViewService }) {
  return (
    <section id="popular" className="mx-auto max-w-[1240px] px-[18px] py-12 sm:px-7 sm:pb-[68px] sm:pt-[34px]">
      <SectionHeading
        kicker="Top rated near you"
        title="Popular services"
        action={<Button variant="secondary" to="/services" iconRight="arrow">View all</Button>}
      />
      <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} onView={onViewService} />
        ))}
      </div>
    </section>
  )
}
