import { useState } from 'react'
import { Check, ChevronDown, Star, ArrowUpRight } from 'lucide-react'
import { MAINTENANCE_PLANS, TESTIMONIALS, FAQS } from '../data/servicesData'

export default function PlansAndFaq({ onSelectPlan }) {
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <section id="plans" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Preventive Retainers</span>
              <h2 className="display-title">
                Keep every system running at <em>peak</em> efficiency.
              </h2>
            </div>

            <div className="billing-toggle" role="group" aria-label="Billing interval">
              <button
                type="button"
                className={`billing-btn ${!annual ? 'active' : ''}`}
                onClick={() => setAnnual(false)}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`billing-btn ${annual ? 'active' : ''}`}
                onClick={() => setAnnual(true)}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="plans-grid">
            {MAINTENANCE_PLANS.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice
              return (
                <div
                  key={plan.id}
                  className={`plan-card ${plan.featured ? 'featured' : ''}`}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', margin: 0 }}>
                        {plan.name}
                      </h3>
                      {plan.featured && <span className="mono-tag">MOST POPULAR</span>}
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0 0 1.4rem' }}>
                      {plan.tagline}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginBottom: '1.3rem' }}>
                      <span className="plan-price">${price}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        / month {annual ? 'billed annually' : ''}
                      </span>
                    </div>

                    <ul className="deliverables-list">
                      {plan.features.map((feat) => (
                        <li key={feat}>
                          <Check size={15} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onSelectPlan(`${plan.name} (${annual ? 'Annual' : 'Monthly'} — $${price}/mo)`)}
                  >
                    Enroll in {plan.name} <ArrowUpRight size={15} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Client Perspectives</span>
              <h2 className="display-title">
                Trusted by <em>1,400+</em> property owners.
              </h2>
            </div>
            <p className="section-subtitle">
              Real feedback from homeowners, architects, and studio founders who partnered with our
              in-house crews.
            </p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="testimonial-card"
                style={{ margin: 0 }}
              >
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.9rem' }}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="var(--gold)" color="var(--gold)" />
                  ))}
                </div>
                <p style={{ fontSize: '0.98rem', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{item.role}</div>
                  </div>
                  <span className="mono-tag">{item.location}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Common Questions</span>
              <h2 className="display-title">
                Clarity before you <em>break ground</em>.
              </h2>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className="faq-item" key={item.q}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-body">{item.a}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
