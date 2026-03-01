import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const timeSlots = [
    { time: '9:00 – 11:00 AM', available: false },
    { time: '11:00 AM – 1:00 PM', available: true },
    { time: '1:00 – 3:00 PM', available: true },
    { time: '4:00 – 6:00 PM', available: true, aiPick: true },
    { time: '6:00 – 8:00 PM', available: true },
    { time: '8:00 – 10:00 PM', available: false }
]

export default function TimeSlotsPage() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
    const [selectedSlot, setSelectedSlot] = useState(3) // AI pick default
    const [confirmed, setConfirmed] = useState(false)
    const navigate = useNavigate()

    const handleConfirm = () => {
        setConfirmed(true)
        setTimeout(() => navigate('/tracking'), 1200)
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Select Delivery Slot</h1>
                <p className="page-subtitle">Choose your preferred delivery time — AI recommends the best option</p>
            </div>

            <div className="slot-grid">
                {/* Left: Slot Selection */}
                <div className="card">
                    <div className="ai-recommend">
                        <div className="ai-recommend-label">🤖 AI Recommended Slot</div>
                        <div className="ai-recommend-text">
                            Based on your availability history, we suggest <strong>Today 4:00 – 6:00 PM</strong>
                        </div>
                    </div>

                    <div className="date-picker-label">Choose Date</div>
                    <input
                        className="date-input"
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                    />

                    <div className="slots-label">Available Slots</div>
                    <div className="slots-grid">
                        {timeSlots.map((slot, idx) => (
                            <button
                                key={idx}
                                className={`slot-btn ${!slot.available ? 'unavailable' : ''} ${selectedSlot === idx ? 'selected' : ''} ${slot.aiPick ? 'ai-pick' : ''}`}
                                disabled={!slot.available}
                                onClick={() => setSelectedSlot(idx)}
                            >
                                {slot.time}
                                {slot.aiPick && <span className="slot-ai-badge">AI Pick</span>}
                                {!slot.available && <span className="slot-ai-badge" style={{ color: 'var(--text-muted)' }}>Unavailable</span>}
                            </button>
                        ))}
                    </div>

                    <button className="confirm-btn" onClick={handleConfirm} disabled={confirmed}>
                        {confirmed ? '✓ Slot Confirmed!' : 'Confirm Slot'}
                    </button>
                </div>

                {/* Right: Summary */}
                <div className="card">
                    <div className="card-title" style={{ marginBottom: 16 }}>
                        <span className="card-title-icon">📋</span>
                        Delivery Summary
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                            Selected Date
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>
                            {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                            Selected Time
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-primary)' }}>
                            {selectedSlot !== null ? timeSlots[selectedSlot]?.time : 'Not selected'}
                        </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                            Order
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 500 }}>Order #4821</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>QuickBite Restaurant → Your Address</div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
                            AI Confidence
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                                width: 120, height: 6, background: '#e8e5e0', borderRadius: 3, overflow: 'hidden'
                            }}>
                                <div style={{ width: '87%', height: '100%', background: 'var(--color-green)', borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-green)' }}>87%</span>
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                            High confidence for selected slot
                        </div>
                    </div>

                    <div style={{ padding: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        💡 <strong>Why this slot?</strong> Our AI analyzed your past availability patterns,
                        current traffic conditions, and seller preparation times to recommend the optimal delivery window.
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 4 }}>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        background: 'none', border: 'none', color: 'var(--accent-primary)',
                        fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
                    }}
                >
                    ← Prefer a different date?
                </button>
            </div>
        </div>
    )
}
