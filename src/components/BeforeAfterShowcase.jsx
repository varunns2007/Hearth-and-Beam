import { useState } from 'react'
import { MoveHorizontal, MapPin, Clock, TrendingUp } from 'lucide-react'
import { TRANSFORMATIONS } from '../data/servicesData'

function ArchitecturalScene({ variant, palette }) {
  const isAfter = variant === 'after'
  return (
    <svg viewBox="0 0 800 500" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      {/* Room backdrop */}
      <rect
        width="800"
        height="500"
        fill={isAfter ? palette.afterWall : palette.beforeWall}
      />
      {/* Ceiling & floor */}
      <polygon
        points="0,0 800,0 710,72 90,72"
        fill={isAfter ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.25)'}
      />
      <polygon
        points="90,375 710,375 800,500 0,500"
        fill={isAfter ? '#9f7c58' : '#2a2826'}
      />

      {/* Window / Glazing */}
      <rect
        x="130"
        y="108"
        width="210"
        height="175"
        rx="4"
        fill={isAfter ? '#bfe0e8' : '#596169'}
        stroke={isAfter ? '#242220' : '#2b2927'}
        strokeWidth="6"
      />
      {isAfter ? (
        <>
          <line x1="235" y1="108" x2="235" y2="283" stroke="#242220" strokeWidth="3" />
          <polygon points="133,283 337,283 415,435 75,435" fill="rgba(255, 240, 200, 0.22)" />
        </>
      ) : (
        <>
          <line x1="235" y1="108" x2="235" y2="283" stroke="#2b2927" strokeWidth="8" />
          <line x1="130" y1="195" x2="340" y2="195" stroke="#2b2927" strokeWidth="8" />
        </>
      )}

      {/* Cabinetry / Wall Feature */}
      {isAfter ? (
        <>
          {/* Warm slatted timber & stone island */}
          <rect x="415" y="105" width="245" height="270" rx="4" fill={palette.afterWood} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={i}
              x1={432 + i * 28}
              y1="115"
              x2={432 + i * 28}
              y2="365"
              stroke="rgba(25,18,12,0.22)"
              strokeWidth="4"
            />
          ))}
          {/* Stone island */}
          <rect x="330" y="295" width="300" height="92" rx="4" fill="#f7f4ee" />
          <rect x="322" y="286" width="316" height="14" rx="2" fill="#ffffff" />
          {/* Warm pendant glow */}
          <circle cx="480" cy="145" r="46" fill={palette.afterGlow} opacity="0.4" />
          <line x1="480" y1="0" x2="480" y2="128" stroke="#222" strokeWidth="2.5" />
          <ellipse cx="480" cy="132" rx="34" ry="10" fill="#222" />
        </>
      ) : (
        <>
          {/* Old boxy divider & harsh overhead tube */}
          <rect x="425" y="125" width="215" height="250" fill={palette.beforeAccent} />
          <rect x="445" y="150" width="80" height="90" fill="#4f4a45" />
          <rect x="540" y="150" width="80" height="90" fill="#4f4a45" />
          <rect x="330" y="315" width="200" height="60" fill="#524d47" />
          {/* Harsh fluorescent bar */}
          <rect x="320" y="34" width="160" height="10" rx="3" fill="#cdd9e5" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

export default function BeforeAfterShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [splitPct, setSplitPct] = useState(54)
  const active = TRANSFORMATIONS[activeIdx]

  return (
    <section id="transformations" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Measured Transformations</span>
            <h2 className="display-title">
              Drag to inspect <em>before &amp; after</em> builds.
            </h2>
          </div>

          <div className="filter-pills">
            {TRANSFORMATIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`filter-pill ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => {
                  setActiveIdx(idx)
                  setSplitPct(54)
                }}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="showcase-grid">
          <div className="compare-frame">
            <div className="compare-layer">
              <ArchitecturalScene variant="after" palette={active.palette} />
            </div>

            <div
              className="compare-layer"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <ArchitecturalScene variant="before" palette={active.palette} />
            </div>

            <span className="compare-badge left">BEFORE</span>
            <span className="compare-badge right">AFTER • HEARTH &amp; BEAM</span>

            <div className="compare-divider" style={{ left: `${splitPct}%` }} />
            <div className="compare-handle" style={{ left: `${splitPct}%` }}>
              <MoveHorizontal size={18} />
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={splitPct}
              onChange={(e) => setSplitPct(Number(e.target.value))}
              className="compare-range"
              aria-label="Before and after comparison slider"
            />
          </div>

          <div className="panel-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              <span className="mono-tag">
                <MapPin size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                {active.location}
              </span>
              <span className="sage-tag">
                <TrendingUp size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                {active.metric}
              </span>
            </div>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', margin: '0 0 0.75rem', lineHeight: 1.1 }}>
              {active.title}
            </h3>
            <p style={{ color: 'var(--text-muted)', margin: '0 0 1.4rem' }}>{active.summary}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem', marginBottom: '1.35rem' }}>
              <div
                style={{
                  padding: '0.9rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surface-elevated)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-subtle)', marginBottom: '0.45rem' }}>
                  EXISTING CONDITION
                </div>
                {active.beforeTags.map((tag) => (
                  <div key={tag} style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    • {tag}
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: '0.9rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--sage-soft)',
                  border: '1px solid var(--sage)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--sage)', marginBottom: '0.45rem' }}>
                  UPGRADED OUTCOME
                </div>
                {active.afterTags.map((tag) => (
                  <div key={tag} style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.25rem' }}>
                    ✓ {tag}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.86rem',
              }}
            >
              <span>
                <Clock size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                Completed in <strong>{active.duration}</strong>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                Contract: <strong>{active.budget}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
