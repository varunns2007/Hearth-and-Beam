import { Check, Copy, Trash2, CalendarPlus, Sparkles } from 'lucide-react'
import {
  SERVICES,
  PROPERTY_TYPES,
  URGENCY_TIERS,
  SCOPE_ADDONS,
} from '../data/servicesData'

export default function QuoteEstimator({
  selectedServiceIds,
  onToggleService,
  propertyType,
  onChangePropertyType,
  sqft,
  onChangeSqft,
  urgency,
  onChangeUrgency,
  selectedAddons,
  onToggleAddon,
  estimate,
  onCopySummary,
  onBookScope,
}) {
  const selectedServices = SERVICES.filter((s) => selectedServiceIds.includes(s.id))

  return (
    <section id="estimator" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Interactive Scope Builder</span>
            <h2 className="display-title">
              Calculate your <em>exact</em> project scope.
            </h2>
          </div>
          <p className="section-subtitle">
            Combine services, dial in your property footprint, and pick a crew velocity. Multi-trade
            scopes automatically qualify for an 8% coordination discount.
          </p>
        </div>

        <div className="estimator-layout">
          <div className="panel-card">
            <div className="estimator-group">
              <div className="group-label">
                <span>1. Included Services ({selectedServices.length})</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                  Click any chip to toggle
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {SERVICES.map((s) => {
                  const active = selectedServiceIds.includes(s.id)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`filter-pill ${active ? 'active' : ''}`}
                      onClick={() => onToggleService(s.id)}
                    >
                      {active ? '✓ ' : '+ '}
                      {s.title}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="estimator-group">
              <div className="group-label">
                <span>2. Property Type</span>
              </div>
              <div className="option-grid">
                {PROPERTY_TYPES.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    className={`option-chip ${propertyType === pt.id ? 'selected' : ''}`}
                    onClick={() => onChangePropertyType(pt.id)}
                  >
                    <span className="option-chip-title">{pt.label}</span>
                    <span className="option-chip-sub">{pt.note}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-group">
              <div className="group-label">
                <span>3. Affected Area Footprint</span>
                <span className="mono-tag">{sqft.toLocaleString()} sq. ft.</span>
              </div>
              <input
                type="range"
                min={450}
                max={4500}
                step={50}
                value={sqft}
                onChange={(e) => onChangeSqft(Number(e.target.value))}
                className="range-slider"
                aria-label="Property area in square feet"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.74rem',
                  color: 'var(--text-subtle)',
                  marginTop: '0.35rem',
                }}
              >
                <span>450 sq. ft. (Single Wing)</span>
                <span>2,200 sq. ft.</span>
                <span>4,500 sq. ft. (Estate)</span>
              </div>
            </div>

            <div className="estimator-group">
              <div className="group-label">
                <span>4. Crew Velocity &amp; Start Window</span>
              </div>
              <div className="option-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {URGENCY_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    className={`option-chip ${urgency === tier.id ? 'selected' : ''}`}
                    onClick={() => onChangeUrgency(tier.id)}
                  >
                    <span className="option-chip-title">{tier.label}</span>
                    <span className="option-chip-sub">{tier.note}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-group">
              <div className="group-label">
                <span>5. Engineering &amp; Concierge Add-ons</span>
              </div>
              {SCOPE_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id)
                return (
                  <div
                    key={addon.id}
                    role="checkbox"
                    aria-checked={checked}
                    tabIndex={0}
                    className={`addon-row ${checked ? 'selected' : ''}`}
                    onClick={() => onToggleAddon(addon.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onToggleAddon(addon.id)
                      }
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{addon.label}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {addon.description}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                        +${addon.price}
                      </span>
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 6,
                          border: '1px solid var(--border-strong)',
                          background: checked ? 'var(--accent)' : 'transparent',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        {checked && <Check size={14} />}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <aside className="panel-card summary-sticky" aria-label="Estimate summary">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="mono-tag">LIVE ESTIMATE SHEET</span>
              <span className="sage-tag">EST. {estimate.estimatedWeeks} WEEKS</span>
            </div>

            {selectedServices.length === 0 ? (
              <div
                style={{
                  padding: '1.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surface-elevated)',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                  marginBottom: '1rem',
                }}
              >
                Select at least one service on the left or from the catalog above to generate a
                detailed breakdown.
              </div>
            ) : (
              <div style={{ marginBottom: '1rem' }}>
                {selectedServices.map((s) => (
                  <div className="summary-line" key={s.id}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <button
                        type="button"
                        onClick={() => onToggleService(s.id)}
                        title={`Remove ${s.title}`}
                        style={{
                          background: 'transparent',
                          border: 0,
                          padding: 2,
                          color: 'var(--text-subtle)',
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                      {s.title}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                      ${s.basePrice.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="summary-line">
              <span style={{ color: 'var(--text-muted)' }}>
                Scale &amp; Property Factor ({sqft.toLocaleString()} sq. ft.)
              </span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {estimate.scaleAdjustment >= 0 ? '+' : '-'}$
                {Math.abs(estimate.scaleAdjustment).toLocaleString()}
              </span>
            </div>

            {estimate.urgencyCost > 0 && (
              <div className="summary-line">
                <span style={{ color: 'var(--text-muted)' }}>Priority / Express Scheduling</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  +${estimate.urgencyCost.toLocaleString()}
                </span>
              </div>
            )}

            {estimate.addonsCost > 0 && (
              <div className="summary-line">
                <span style={{ color: 'var(--text-muted)' }}>
                  Concierge Add-ons ({selectedAddons.length})
                </span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  +${estimate.addonsCost.toLocaleString()}
                </span>
              </div>
            )}

            {estimate.bundleDiscount > 0 && (
              <div className="summary-line" style={{ color: 'var(--sage)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={14} /> Multi-Trade Bundle (8% off)
                </span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  -${estimate.bundleDiscount.toLocaleString()}
                </span>
              </div>
            )}

            <div className="summary-total">
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Estimated Turnkey Investment
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                  Includes materials, labor &amp; warranty
                </div>
              </div>
              <div className="amount">${estimate.total.toLocaleString()}</div>
            </div>

            <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1.35rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={selectedServices.length === 0}
                onClick={onBookScope}
                style={{ opacity: selectedServices.length === 0 ? 0.55 : 1 }}
              >
                <CalendarPlus size={16} /> Lock Scope &amp; Book Walkthrough
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={selectedServices.length === 0}
                onClick={onCopySummary}
                style={{ opacity: selectedServices.length === 0 ? 0.55 : 1 }}
              >
                <Copy size={15} /> Copy Scope Breakdown
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
