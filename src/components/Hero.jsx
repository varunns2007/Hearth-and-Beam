import { ArrowRight, Calculator, ShieldCheck, Clock, Sparkles, Award } from 'lucide-react'

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Fixed-Price Contracts',
    desc: 'Zero surprise change orders',
  },
  {
    icon: Clock,
    title: 'On-Time Guarantee',
    desc: '$250/day credit if delayed',
  },
  {
    icon: Award,
    title: 'Licensed In-House Crew',
    desc: 'Architects, MEP & master trades',
  },
  {
    icon: Sparkles,
    title: 'Open Smart Standards',
    desc: 'Matter, Thread & zero lock-in',
  },
]

export default function Hero({ onOpenBookingModal, selectedCount }) {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-pill">
              <span className="status-dot" />
              <span>Q1 Engineering Crew Availability • 4 Walkthrough Slots Open This Week</span>
            </div>

            <h1 className="hero-title">
              Thoughtful spaces, <em>engineered</em> for modern living.
            </h1>

            <p className="hero-desc">
              Hearth &amp; Beam unites architectural remodeling, net-zero solar microgrids, and
              preventive home care under one accountable engineering team—with live transparent
              scope pricing.
            </p>

            <div className="hero-ctas">
              <a href="#services" className="btn btn-primary">
                Explore Services <ArrowRight size={16} />
              </a>
              <a href="#estimator" className="btn btn-secondary">
                <Calculator size={16} />
                Quote Estimator {selectedCount > 0 ? `(${selectedCount})` : ''}
              </a>
              <button type="button" className="btn btn-ghost" onClick={() => onOpenBookingModal()}>
                Free LiDAR Walkthrough
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">1,420+</div>
                <div className="stat-label">Residences upgraded</div>
              </div>
              <div>
                <div className="stat-value">4.94★</div>
                <div className="stat-label">Verified client rating</div>
              </div>
              <div>
                <div className="stat-value">10 Yr</div>
                <div className="stat-label">Structural workmanship warranty</div>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-header">
              <span className="mono-tag">LIVE PROJECT TELEMETRY</span>
              <span className="sage-tag">98.4% ON-SCHEDULE</span>
            </div>

            <div className="blueprint-preview">
              <svg
                viewBox="0 0 380 185"
                width="100%"
                height="auto"
                role="img"
                aria-label="Architectural elevation schematic"
              >
                <defs>
                  <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <path
                      d="M 18 0 L 0 0 0 18"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.09"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="380" height="185" rx="10" fill="url(#grid)" />
                {/* House elevation */}
                <path
                  d="M45 148 L45 86 L150 38 L255 86 L255 148 Z"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2"
                />
                <path
                  d="M255 148 L336 148 L336 96 L255 96"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                {/* Solar roof array */}
                <path
                  d="M155 46 L236 83 L222 89 L142 52 Z"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                />
                {/* Glazed windows */}
                <rect
                  x="76"
                  y="98"
                  width="54"
                  height="50"
                  fill="var(--sage-soft)"
                  stroke="var(--sage)"
                  strokeWidth="1.5"
                />
                <rect
                  x="155"
                  y="98"
                  width="66"
                  height="34"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                {/* Battery node */}
                <rect
                  x="275"
                  y="112"
                  width="40"
                  height="26"
                  rx="4"
                  fill="var(--sage-soft)"
                  stroke="var(--sage)"
                  strokeWidth="1.5"
                />
                <text
                  x="295"
                  y="129"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--sage)"
                >
                  15kWh
                </text>
                {/* Dimension lines */}
                <line
                  x1="45"
                  y1="166"
                  x2="336"
                  y2="166"
                  stroke="var(--text-subtle)"
                  strokeWidth="1"
                />
                <text
                  x="190"
                  y="178"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  SPAN 42.5 FT • THERMAL R-48 • MATTER OS
                </text>
              </svg>
            </div>

            <div className="hero-mini-list">
              <div className="hero-mini-item">
                <span>Kitchen + Structural Island</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                  6 Weeks
                </span>
              </div>
              <div className="hero-mini-item">
                <span>Solar Roof + 10kWh Battery Tie-In</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--sage)' }}>
                  -26% Utility Cost
                </span>
              </div>
              <div className="hero-mini-item">
                <span>Bundled Multi-Trade Discount</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Save 8% Auto</span>
              </div>
            </div>
          </div>
        </div>

        <div className="highlights-strip">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div className="highlight-pill" key={item.title}>
                <div className="highlight-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
