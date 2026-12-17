import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const icons = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    spark: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const categories = [
  { name: 'Deep Cleaning', count: '128 services', color: '#dff4ed', icon: '✦' },
  { name: 'Plumbing', count: '96 services', color: '#dcecff', icon: '◉' },
  { name: 'Electrical', count: '84 services', color: '#fff0c9', icon: 'ϟ' },
  { name: 'Gardening', count: '72 services', color: '#e4f1d6', icon: '♧' },
  { name: 'Labor & Moving', count: '63 services', color: '#eee2ff', icon: '◆' },
]

const services = [
  { name: 'Complete Home Deep Cleaning', company: 'CleanPro Services', location: 'Colombo', rating: '4.9', reviews: '186', price: 'Rs. 8,500', tag: 'Popular', color: 'mint' },
  { name: 'Emergency Pipe Repair', company: 'AquaFix Experts', location: 'Kandy', rating: '4.8', reviews: '124', price: 'Rs. 3,200', tag: 'Available today', color: 'blue' },
  { name: 'Certified Electrician Visit', company: 'VoltLine Electrical', location: 'Gampaha', rating: '4.9', reviews: '211', price: 'Rs. 2,800', tag: 'Verified', color: 'yellow' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [notice, setNotice] = useState('')
  const [activeModal, setActiveModal] = useState(null)
  const [selectedService, setSelectedService] = useState(null)

  const runSearch = (event) => {
    event.preventDefault()
    setNotice(search || selectedCategory
      ? `Showing matches for ${[search, selectedCategory, location].filter(Boolean).join(' • ')}`
      : 'Enter a service or choose a category to begin.')
    document.querySelector('#popular')?.scrollIntoView({ behavior: 'smooth' })
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedService(null)
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#" aria-label="TaskBridge home">
          <span className="brand-mark"><span></span><span></span></span>
          <span>Task<span>Bridge</span></span>
        </a>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#categories" onClick={() => setMenuOpen(false)}>Find a service</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#business" onClick={() => setMenuOpen(false)}>For organizations</a>
        </nav>

        <div className="header-actions">
          <button className="text-button" type="button" onClick={() => setActiveModal('signin')}>Sign in</button>
          <button className="primary-button compact" type="button" onClick={() => setActiveModal('signup')}>Get started</button>
          <button className="menu-button" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Icon name="spark" size={17} /> Trusted local professionals</div>
            <h1>The right person for every <span>task.</span></h1>
            <p>Discover verified service organizations, compare quotes and get the job done—without the hassle.</p>

            <form className="search-panel" onSubmit={runSearch}>
              <label className="search-field">
                <span className="field-icon"><Icon name="search" /></span>
                <span>
                  <small>What do you need?</small>
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try “home cleaning”" />
                </span>
              </label>
              <label className="search-field location-field">
                <span className="field-icon"><Icon name="pin" /></span>
                <span>
                  <small>Location</small>
                  <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or area" />
                </span>
              </label>
              <button className="search-button" type="submit" aria-label="Search services">
                <Icon name="search" size={22} />
                <span>Search</span>
              </button>
            </form>
            {notice && <p className="search-notice" role="status">{notice}</p>}

            <div className="trust-row">
              <div className="avatar-stack" aria-hidden="true"><span>AK</span><span>NM</span><span>SR</span></div>
              <div>
                <div className="stars" aria-label="4.9 out of 5 stars">
                  {[1,2,3,4,5].map((star) => <Icon key={star} name="star" size={14} />)}
                  <strong>4.9</strong>
                </div>
                <small>from 2,000+ customer reviews</small>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Service booking preview">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="booking-card">
              <div className="booking-head">
                <div>
                  <small>Upcoming service</small>
                  <h3>Deep Home Cleaning</h3>
                </div>
                <span className="status-dot">Confirmed</span>
              </div>
              <div className="booking-map">
                <div className="map-road road-a"></div>
                <div className="map-road road-b"></div>
                <div className="map-pin"><Icon name="pin" size={18} /></div>
                <div className="provider-avatar">CP</div>
              </div>
              <div className="booking-details">
                <div><Icon name="calendar" /><span><small>Date & time</small><strong>Sat, 24 Aug · 9:30 AM</strong></span></div>
                <div className="provider-row">
                  <div className="provider-logo">CP</div>
                  <span><small>Service provider</small><strong>CleanPro Services</strong></span>
                  <span className="verified"><Icon name="check" size={13} /> Verified</span>
                </div>
              </div>
            </div>
            <div className="floating-card professionals">
              <div className="mini-icon"><Icon name="check" /></div>
              <div><strong>Verified pros</strong><small>Background checked</small></div>
            </div>
            <div className="floating-card savings">
              <strong>30%</strong>
              <span><small>Average savings</small><small>with quotes</small></span>
            </div>
          </div>
        </section>

        <section className="category-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Explore services</span>
              <h2>What can we help you with?</h2>
            </div>
            <a href="#popular">View all services <Icon name="arrow" /></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button
                className={selectedCategory === category.name ? 'category-card selected' : 'category-card'}
                key={category.name}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.name)
                  setNotice(`Browsing ${category.name}`)
                  document.querySelector('#popular')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span className="category-icon" style={{ background: category.color }}>{category.icon}</span>
                <span><strong>{category.name}</strong><small>{category.count}</small></span>
                <Icon name="arrow" size={18} />
              </button>
            ))}
          </div>
        </section>

        <section className="popular-section" id="popular">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Top rated near you</span>
              <h2>Popular services</h2>
            </div>
            <button className="outline-button" type="button">View all <Icon name="arrow" /></button>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <div className={`service-image ${service.color}`}>
                  <span className="service-tag">{service.tag}</span>
                  <div className="service-illustration">
                    <span className="illustration-window"></span>
                    <span className="illustration-tool"></span>
                  </div>
                  <button type="button" aria-label={`View ${service.name}`} onClick={() => setSelectedService(service)}>↗</button>
                </div>
                <div className="service-content">
                  <div className="service-meta"><span className="rating"><Icon name="star" size={13} /> {service.rating}</span><span>({service.reviews})</span></div>
                  <h3>{service.name}</h3>
                  <p>{service.company}</p>
                  <div className="service-footer">
                    <span><Icon name="pin" size={15} /> {service.location}</span>
                    <strong>From {service.price}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading centered">
            <span className="section-kicker">Simple & secure</span>
            <h2>Get it done in three easy steps</h2>
          </div>
          <div className="steps">
            {[
              ['01', 'Tell us what you need', 'Post a job or search for an exact service in minutes.'],
              ['02', 'Compare your options', 'Review profiles, prices, availability and verified reviews.'],
              ['03', 'Book and track', 'Confirm your booking, track progress and pay securely.'],
            ].map(([number, title, copy]) => (
              <article className="step" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="business-section" id="business">
          <div className="business-copy">
            <span className="section-kicker light">For service organizations</span>
            <h2>Grow your team. Manage every job.</h2>
            <p>Join the marketplace and manage employees, shifts, assignments, invoices and payments in one place.</p>
            <button className="white-button" type="button" onClick={() => setActiveModal('organization')}>Register your organization <Icon name="arrow" /></button>
          </div>
          <div className="business-dashboard">
            <div className="dash-top"><strong>Organization overview</strong><span>Monthly</span></div>
            <div className="dash-metrics">
              <div><small>Active jobs</small><strong>24</strong><span>+8 this month</span></div>
              <div><small>Revenue</small><strong>Rs. 482k</strong><span>+12.4%</span></div>
              <div><small>Team on duty</small><strong>16</strong><span>4 free today</span></div>
            </div>
            <div className="dash-chart">
              {[42,58,48,76,68,88,72,94,82,100].map((height, index) => <span key={index} style={{ height: `${height}%` }}></span>)}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#"><span className="brand-mark"><span></span><span></span></span><span>Task<span>Bridge</span></span></a>
        <p>Connecting people, work and opportunity.</p>
        <div><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Support</a></div>
      </footer>

      {(activeModal || selectedService) && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeModal()
        }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" type="button" aria-label="Close" onClick={closeModal}>
              <Icon name="close" size={18} />
            </button>

            {selectedService ? (
              <>
                <span className="section-kicker">{selectedService.tag}</span>
                <h2 id="modal-title">{selectedService.name}</h2>
                <p className="modal-lead">{selectedService.company} · {selectedService.location}</p>
                <div className="modal-service-summary">
                  <div><small>Rating</small><strong><Icon name="star" size={14} /> {selectedService.rating}</strong></div>
                  <div><small>Starting from</small><strong>{selectedService.price}</strong></div>
                </div>
                <button className="primary-button modal-submit" type="button" onClick={() => {
                  closeModal()
                  setNotice(`Your booking request for ${selectedService.name} is ready`)
                }}>Request this service</button>
              </>
            ) : (
              <>
                <span className="section-kicker">
                  {activeModal === 'signin' ? 'Welcome back' : activeModal === 'organization' ? 'Business registration' : 'Create an account'}
                </span>
                <h2 id="modal-title">
                  {activeModal === 'signin' ? 'Sign in to TaskBridge' : activeModal === 'organization' ? 'Join as an organization' : 'Find trusted help today'}
                </h2>
                <form className="modal-form" onSubmit={(event) => {
                  event.preventDefault()
                  closeModal()
                  setNotice(activeModal === 'organization'
                    ? 'Your organization registration has been submitted'
                    : activeModal === 'signin'
                      ? 'Sign-in is ready to continue'
                      : 'Your TaskBridge account is ready to continue')
                }}>
                  {activeModal !== 'signin' && (
                    <label>
                      <span>Full name / Organization</span>
                      <input required placeholder={activeModal === 'organization' ? 'Organization name' : 'Your name'} />
                    </label>
                  )}
                  <label>
                    <span>Email address</span>
                    <input required type="email" placeholder="you@example.com" />
                  </label>
                  {activeModal !== 'organization' && (
                    <label>
                      <span>Password</span>
                      <input required type="password" placeholder="At least 8 characters" />
                    </label>
                  )}
                  <button className="primary-button modal-submit" type="submit">
                    {activeModal === 'signin' ? 'Sign in' : activeModal === 'organization' ? 'Submit registration' : 'Create account'}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
