import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'
import CategoryCard from '@/features/services/components/CategoryCard'
import SectionHeading from './SectionHeading'

export default function CategorySection({ categories, selectedCategory = '', onSelect }) {
  return (
    <section id="categories" className="mx-auto max-w-[1240px] border-t border-line px-[18px] py-12 sm:px-7 sm:py-[68px]">
      <SectionHeading
        kicker="Explore services"
        title="What can we help you with?"
        action={
          <Link to="/services" className="flex items-center gap-2 text-[13px] font-extrabold text-brand-600 hover:text-brand-500">
            View all services <Icon name="arrow" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {categories.map((category) => (
          <CategoryCard
            key={category.name}
            category={category}
            selected={selectedCategory === category.name}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  )
}
