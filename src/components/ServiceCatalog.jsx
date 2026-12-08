import { useMemo, useState } from 'react'
import {
  Search,
  Check,
  Plus,
  Star,
  Clock,
  Hammer,
  Zap,
  Palette,
  Shield,
  Info,
} from 'lucide-react'
import { SERVICES, SERVICE_CATEGORIES } from '../data/servicesData'

const CATEGORY_ICON = {
  'Architecture & Remodel': Hammer,
  'Smart Home & Solar': Zap,
  'Interior Styling': Palette,
  'Preventive Care': Shield,
}

export default function ServiceCatalog({
  selectedServiceIds,
  onToggleService,
  onInspectService,
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('recommended')

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = SERVICES.filter((s) => {
      const matchesCat = category === 'All' || s.category === category
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.deliverables.some((d) => d.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.basePrice - b.basePrice)
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.basePrice - a.basePrice)
    } else if (sortBy === 'fastest') {
      list = [...list].sort((a, b) => a.durationWeeks - b.durationWeeks)
    }
    return list
  }, [category, query, sortBy])

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Curated Capabilities</span>
            <h2 className="display-title">
              Every discipline, <em>one</em> accountable studio.
            </h2>
          </div>
          <p className="section-subtitle">
            Filter by trade or add multiple services directly to your live Project Scope Estimator to
            unlock coordinated scheduling and automatic 8% multi-trade savings.
          </p>
        </div>

        <div className="catalog-controls">
          <div className="filter-pills" role="tablist" aria-label="Service categories">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-sort-group">
            <div className="input-wrap">
              <Search size={15} />
              <input
                type="search"
                className="text-input"
                placeholder="Search solar, kitchen, acoustic..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search services"
              />
            </div>

            <select
              className="select-input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort services"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="fastest">Fastest Turnaround</option>
            </select>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="panel-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>
              No services matched &ldquo;{query}&rdquo; in {category}.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategory('All')
                setQuery('')
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="services-grid">
            {filteredServices.map((service) => {
              const Icon = CATEGORY_ICON[service.category] || Hammer
              const isSelected = selectedServiceIds.includes(service.id)
              return (
                <article className="service-card" key={service.id}>
                  <div>
                    <div className="service-card-top">
                      <div className="service-icon-box">
                        <Icon size={20} />
                      </div>
                      <span className="mono-tag">{service.badge}</span>
                    </div>

                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-summary">{service.summary}</p>

                    <ul className="deliverables-list">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <Check size={14} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="service-meta">
                      <div className="price-block">
                        <strong>${service.basePrice.toLocaleString()}</strong>
                        <span>{service.unitLabel}</span>
                      </div>

                      <div style={{ textAlign: 'right', color: 'var(--text-muted)' }}>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            color: 'var(--text)',
                            fontWeight: 600,
                          }}
                        >
                          <Star size={14} fill="var(--gold)" color="var(--gold)" />
                          {service.rating.toFixed(1)}
                          <span style={{ color: 'var(--text-subtle)', fontWeight: 400 }}>
                            ({service.reviews})
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            gap: '0.3rem',
                            fontSize: '0.76rem',
                          }}
                        >
                          <Clock size={12} /> {service.durationWeeks}{' '}
                          {service.durationWeeks === 1 ? 'week' : 'weeks'}
                        </div>
                      </div>
                    </div>

                    <div className="service-actions" style={{ marginTop: '0.9rem' }}>
                      <button
                        type="button"
                        className={`btn ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                        onClick={() => onToggleService(service.id)}
                      >
                        {isSelected ? (
                          <>
                            <Check size={15} /> Added to Scope
                          </>
                        ) : (
                          <>
                            <Plus size={15} /> Add to Quote
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => onInspectService(service)}
                        aria-label={`Inspect ${service.title} details`}
                        title="View full specs & warranty"
                      >
                        <Info size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
