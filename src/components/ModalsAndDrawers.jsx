import { useState } from 'react'
import { X, Check, Calendar, ShieldCheck, Trash2, Star, Clock } from 'lucide-react'
import { SERVICES } from '../data/servicesData'

const TIME_SLOTS = ['09:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '05:30 PM', 'Sat 10:00 AM']

export function ServiceDetailModal({ service, isSelected, onToggleService, onClose, onBookService }) {
  if (!service) return null

  return (
    <div className="overlay-backdrop center" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="mono-tag">{service.category}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem', margin: '0 0 0.5rem', lineHeight: 1.1 }}>
          {service.title}
        </h3>
        <p style={{ color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>{service.summary}</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-alt)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Starting Scope</div>
            <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem' }}>
              ${service.basePrice.toLocaleString()}
            </strong>
          </div>
          <div style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-alt)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Est. Timeline</div>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={14} /> {service.durationWeeks} weeks
            </strong>
          </div>
          <div style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-alt)' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Client Score</div>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Star size={14} fill="var(--gold)" color="var(--gold)" /> {service.rating} ({service.reviews})
            </strong>
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.6rem' }}>
            Included Engineering Deliverables
          </div>
          <ul className="deliverables-list">
            {service.deliverables.map((item) => (
              <li key={item}>
                <Check size={15} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.8rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--sage-soft)',
            color: 'var(--sage)',
            fontSize: '0.85rem',
            marginBottom: '1.4rem',
          }}
        >
          <ShieldCheck size={17} />
          <span>{service.warranty}</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onToggleService(service.id)}
          >
            {isSelected ? 'Remove from Estimator' : 'Add to Quote Estimator'}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onBookService(service.title)}
          >
            Book Site Walkthrough
          </button>
        </div>
      </div>
    </div>
  )
}

export function BookingModal({
  isOpen,
  onClose,
  initialLabel,
  selectedServiceIds,
  estimateTotal,
  onConfirmBooking,
}) {
  const todayStr = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [date, setDate] = useState(todayStr)
  const [slot, setSlot] = useState(TIME_SLOTS[0])
  const [notes, setNotes] = useState('')

  if (!isOpen) return null

  const scopeNames =
    initialLabel ||
    SERVICES.filter((s) => selectedServiceIds.includes(s.id))
      .map((s) => s.title)
      .join(', ') ||
    'General Architectural Walkthrough'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    const refId = `HB-${Math.floor(1000 + Math.random() * 9000)}`
    onConfirmBooking({
      id: refId,
      scope: scopeNames,
      estimateTotal: initialLabel ? null : estimateTotal,
      customerName: name.trim(),
      email: email.trim(),
      address: address.trim() || 'On-site address pending confirmation',
      date,
      slot,
      notes: notes.trim(),
      status: 'Confirmed Walkthrough',
      createdAt: new Date().toLocaleDateString(),
    })

    setName('')
    setEmail('')
    setAddress('')
    setNotes('')
  }

  return (
    <div className="overlay-backdrop center" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span className="mono-tag">SCHEDULE SITE WALKTHROUGH</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close booking dialog">
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Reserve your engineering visit
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0 0 1.25rem' }}>
          Scope: <strong>{scopeNames}</strong>
          {!initialLabel && estimateTotal > 0 ? ` • Est. $${estimateTotal.toLocaleString()}` : ''}
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-field">
              <label htmlFor="bk-name">Full Name *</label>
              <input
                id="bk-name"
                required
                className="text-input"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="bk-email">Email Address *</label>
              <input
                id="bk-email"
                type="email"
                required
                className="text-input"
                placeholder="alex@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-field">
              <label htmlFor="bk-date">Preferred Date</label>
              <input
                id="bk-date"
                type="date"
                className="text-input"
                min={todayStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="bk-addr">Property City / Street</label>
              <input
                id="bk-addr"
                className="text-input"
                placeholder="742 Evergreen Terrace, Portland"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Arrival Window</label>
            <div className="slot-grid">
              {TIME_SLOTS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`slot-btn ${slot === t ? 'selected' : ''}`}
                  onClick={() => setSlot(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="bk-notes">Project Notes (Optional)</label>
            <textarea
              id="bk-notes"
              rows={2}
              className="textarea-input"
              placeholder="Gate code, target move-in date, or inspiration details..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.3rem' }}>
            <Calendar size={16} /> Confirm Walkthrough Booking
          </button>
        </form>
      </div>
    </div>
  )
}

export function BookingsDrawer({ isOpen, onClose, bookings, onCancelBooking, onOpenNewBooking }) {
  if (!isOpen) return null

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="mono-tag">CLIENT PORTAL</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', margin: '0.35rem 0 0' }}>
              My Bookings ({bookings.length})
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close bookings drawer">
            <X size={16} />
          </button>
        </div>

        {bookings.length === 0 ? (
          <div
            style={{
              padding: '2rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              textAlign: 'center',
            }}
          >
            <p style={{ color: 'var(--text-muted)', margin: '0 0 1rem', fontSize: '0.92rem' }}>
              You haven&apos;t scheduled a walkthrough or service plan yet.
            </p>
            <button type="button" className="btn btn-primary" onClick={onOpenNewBooking}>
              Book Your First Walkthrough
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            {bookings.map((bk) => (
              <div
                key={bk.id}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className="mono-tag">{bk.id}</span>
                  <span className="sage-tag">{bk.status}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                  {bk.scope}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  {bk.date} at {bk.slot} • {bk.address}
                </div>
                {bk.estimateTotal ? (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', marginBottom: '0.6rem' }}>
                    Locked Estimate: ${bk.estimateTotal.toLocaleString()}
                  </div>
                ) : null}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                    {bk.customerName}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}
                    onClick={() => onCancelBooking(bk.id)}
                  >
                    <Trash2 size={13} /> Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  )
}
