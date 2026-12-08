import { useState, useEffect, useMemo } from 'react'
import { CheckCircle2, Mail, Phone, MapPin } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import ServiceCatalog from './components/ServiceCatalog'
import QuoteEstimator from './components/QuoteEstimator'
import BeforeAfterShowcase from './components/BeforeAfterShowcase'
import PlansAndFaq from './components/PlansAndFaq'
import {
  ServiceDetailModal,
  BookingModal,
  BookingsDrawer,
} from './components/ModalsAndDrawers'
import {
  SERVICES,
  PROPERTY_TYPES,
  URGENCY_TIERS,
  SCOPE_ADDONS,
} from './data/servicesData'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('hb_theme') || 'dark')
  const [selectedServiceIds, setSelectedServiceIds] = useState([
    'kitchen-atelier',
    'climate-automation',
  ])
  const [propertyType, setPropertyType] = useState('townhouse')
  const [sqft, setSqft] = useState(1450)
  const [urgency, setUrgency] = useState('standard')
  const [selectedAddons, setSelectedAddons] = useState(['matterport'])

  const [inspectedService, setInspectedService] = useState(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingLabel, setBookingLabel] = useState('')
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false)
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hb_bookings') || '[]')
    } catch {
      return []
    }
  })

  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('hb_theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('hb_bookings', JSON.stringify(bookings))
  }, [bookings])

  const pushToast = (message) => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((prev) => [...prev, { id, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3400)
  }

  const toggleService = (id) => {
    const target = SERVICES.find((s) => s.id === id)
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(id)
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id]
      if (target) {
        pushToast(
          exists
            ? `Removed ${target.title} from scope`
            : `Added ${target.title} to scope`
        )
      }
      return next
    })
  }

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const estimate = useMemo(() => {
    const picked = SERVICES.filter((s) => selectedServiceIds.includes(s.id))
    const baseSum = picked.reduce((acc, s) => acc + s.basePrice, 0)

    const propObj = PROPERTY_TYPES.find((p) => p.id === propertyType) || PROPERTY_TYPES[1]
    const urgObj = URGENCY_TIERS.find((u) => u.id === urgency) || URGENCY_TIERS[0]

    // Area scaling relative to baseline 1,400 sq. ft.
    const areaFactor = 1 + ((sqft - 1400) / 1400) * 0.24
    const scaledBase = Math.round(baseSum * propObj.multiplier * areaFactor)
    const scaleAdjustment = scaledBase - baseSum

    const urgencyCost = Math.round(scaledBase * (urgObj.multiplier - 1))
    const addonsCost = SCOPE_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (acc, a) => acc + a.price,
      0
    )

    const preDiscount = scaledBase + urgencyCost + addonsCost
    const bundleDiscount = picked.length >= 2 ? Math.round(preDiscount * 0.08) : 0
    const total = Math.max(0, preDiscount - bundleDiscount)

    // Parallelized multi-trade weeks calculation
    const maxWeeks = picked.reduce((m, s) => Math.max(m, s.durationWeeks), 0)
    const extraWeeks = picked.length > 1 ? Math.ceil((picked.length - 1) * 0.6) : 0
    const rawWeeks = Math.max(1, Math.round((maxWeeks + extraWeeks) * urgObj.speedFactor))

    return {
      baseSum,
      scaleAdjustment,
      urgencyCost,
      addonsCost,
      bundleDiscount,
      total,
      estimatedWeeks: picked.length === 0 ? 0 : rawWeeks,
    }
  }, [selectedServiceIds, propertyType, sqft, urgency, selectedAddons])

  const handleCopySummary = async () => {
    const picked = SERVICES.filter((s) => selectedServiceIds.includes(s.id))
      .map((s) => `- ${s.title} ($${s.basePrice.toLocaleString()})`)
      .join('\n')
    const text = `Hearth & Beam Project Estimate\nServices:\n${picked}\nFootprint: ${sqft} sq. ft. (${propertyType})\nEstimated Timeline: ${estimate.estimatedWeeks} weeks\nTotal Turnkey Estimate: $${estimate.total.toLocaleString()}`

    try {
      await navigator.clipboard.writeText(text)
      pushToast('Scope summary copied to clipboard')
    } catch {
      pushToast('Scope ready — use Lock Scope to book')
    }
  }

  const openBookingModal = (customLabel = '') => {
    setBookingLabel(customLabel)
    setBookingOpen(true)
  }

  const handleConfirmBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev])
    setBookingOpen(false)
    setBookingsDrawerOpen(true)
    pushToast(`Booking ${newBooking.id} confirmed!`)
  }

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id))
    pushToast(`Booking ${id} cancelled`)
  }

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    pushToast(`Sent seasonal architectural guide to ${newsletterEmail.trim()}`)
    setNewsletterEmail('')
  }

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        scopeCount={selectedServiceIds.length}
        bookingsCount={bookings.length}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onOpenBookingModal={() => openBookingModal('')}
      />

      <main>
        <Hero
          selectedCount={selectedServiceIds.length}
          onOpenBookingModal={() => openBookingModal('')}
        />

        <ServiceCatalog
          selectedServiceIds={selectedServiceIds}
          onToggleService={toggleService}
          onInspectService={(svc) => setInspectedService(svc)}
        />

        <QuoteEstimator
          selectedServiceIds={selectedServiceIds}
          onToggleService={toggleService}
          propertyType={propertyType}
          onChangePropertyType={setPropertyType}
          sqft={sqft}
          onChangeSqft={setSqft}
          urgency={urgency}
          onChangeUrgency={setUrgency}
          selectedAddons={selectedAddons}
          onToggleAddon={toggleAddon}
          estimate={estimate}
          onCopySummary={handleCopySummary}
          onBookScope={() => openBookingModal('')}
        />

        <BeforeAfterShowcase />

        <PlansAndFaq onSelectPlan={(planLabel) => openBookingModal(planLabel)} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: '0.85rem' }}>
                <span className="brand-mark">H</span>
                <span className="brand-text">
                  <span className="brand-name">Hearth &amp; Beam</span>
                  <span className="brand-tag">Architecture • Smart Home</span>
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '34ch', margin: 0 }}>
                Integrated architectural remodeling, clean energy microgrids, and preventive home
                engineering across Portland, Seattle, Austin, and Denver.
              </p>
            </div>

            <div>
              <strong style={{ fontSize: '0.9rem' }}>Studio</strong>
              <ul className="footer-links">
                <li><a href="#services">Service Catalog</a></li>
                <li><a href="#estimator">Quote Estimator</a></li>
                <li><a href="#transformations">Before &amp; After</a></li>
                <li><a href="#plans">Care Retainers</a></li>
              </ul>
            </div>

            <div>
              <strong style={{ fontSize: '0.9rem' }}>Contact Dispatch</strong>
              <ul className="footer-links">
                <li>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                    <Phone size={14} /> (503) 555-0194
                  </span>
                </li>
                <li>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                    <Mail size={14} /> studio@hearthandbeam.build
                  </span>
                </li>
                <li>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                    <MapPin size={14} /> 418 NW Flanders St, Portland
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <strong style={{ fontSize: '0.9rem' }}>Seasonal Home Guide</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '0.5rem 0 0.75rem' }}>
                Quarterly maintenance checklists and energy rebate alerts.
              </p>
              <form onSubmit={handleNewsletter} style={{ display: 'flex', gap: '0.45rem' }}>
                <input
                  type="email"
                  required
                  className="text-input"
                  placeholder="you@email.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  style={{ width: '100%', minWidth: 0 }}
                  aria-label="Email for newsletter"
                />
                <button type="submit" className="btn btn-primary">
                  Join
                </button>
              </form>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border)',
              fontSize: '0.8rem',
              color: 'var(--text-subtle)',
            }}
          >
            <span>© {new Date().getFullYear()} Hearth &amp; Beam Engineering LLC. Licensed &amp; Bonded.</span>
            <span>CCB #248910 • Open Matter &amp; Solar Certified</span>
          </div>
        </div>
      </footer>

      <ServiceDetailModal
        service={inspectedService}
        isSelected={inspectedService ? selectedServiceIds.includes(inspectedService.id) : false}
        onToggleService={toggleService}
        onClose={() => setInspectedService(null)}
        onBookService={(title) => {
          setInspectedService(null)
          openBookingModal(title)
        }}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialLabel={bookingLabel}
        selectedServiceIds={selectedServiceIds}
        estimateTotal={estimate.total}
        onConfirmBooking={handleConfirmBooking}
      />

      <BookingsDrawer
        isOpen={bookingsDrawerOpen}
        onClose={() => setBookingsDrawerOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onOpenNewBooking={() => {
          setBookingsDrawerOpen(false)
          openBookingModal('')
        }}
      />

      <div className="toast-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-item">
            <CheckCircle2 size={16} color="var(--sage)" style={{ flexShrink: 0 }} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  )
}
