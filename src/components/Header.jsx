import { useState, useEffect } from 'react'
import { Sun, Moon, CalendarCheck, Layers, Menu, X } from 'lucide-react'

export default function Header({
  theme,
  onToggleTheme,
  scopeCount,
  bookingsCount,
  onOpenBookings,
  onOpenBookingModal,
}) {
  const [scrollPct, setScrollPct] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#services', label: 'Services' },
    { href: '#estimator', label: 'Quote Estimator' },
    { href: '#transformations', label: 'Transformations' },
    { href: '#plans', label: 'Care Plans' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">H</span>
            <span className="brand-text">
              <span className="brand-name">Hearth &amp; Beam</span>
              <span className="brand-tag">Architecture • Smart Home</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="#estimator"
              className="icon-btn"
              title="View Project Scope Estimator"
              aria-label="View Project Scope Estimator"
            >
              <Layers size={17} />
              {scopeCount > 0 && <span className="badge-count">{scopeCount}</span>}
            </a>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenBookings}
              title="My Bookings & Requests"
              aria-label="My Bookings and Requests"
            >
              <CalendarCheck size={17} />
              {bookingsCount > 0 && <span className="badge-count">{bookingsCount}</span>}
            </button>

            <button type="button" className="btn btn-primary" onClick={() => onOpenBookingModal()}>
              Book Walkthrough
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="container"
            style={{
              paddingBottom: '1rem',
              display: 'grid',
              gap: '0.6rem',
              borderTop: '1px solid var(--border)',
              paddingTop: '0.8rem',
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: 500 }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  )
}
