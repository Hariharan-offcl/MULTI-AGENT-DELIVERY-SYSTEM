import { useNavigate } from 'react-router-dom'

export default function TrackingPage() {
    const navigate = useNavigate()

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Live Tracking</h1>
                <p className="page-subtitle">Real-time delivery status and route visualization</p>
            </div>

            <div className="tracking-layout">
                {/* Left: Map + Info */}
                <div>
                    <div className="card" style={{ marginBottom: 16 }}>
                        <div className="map-placeholder">
                            <div className="map-label">🗺️ Route Map Placeholder</div>
                        </div>

                        <div className="order-header-row">
                            <div className="order-id-title">ORDER #4821</div>
                            <span className="order-card-status status-on-track">On Time</span>
                        </div>

                        <div className="order-eta">
                            ETA: 4:32 PM  |  Driver: Ravi K.
                        </div>
                    </div>

                    <button className="reschedule-btn" onClick={() => navigate('/time-slots')}>
                        📅 Reschedule
                    </button>
                </div>

                {/* Right: Timeline */}
                <div className="card">
                    <div className="card-title" style={{ marginBottom: 20 }}>
                        <span className="card-title-icon">📍</span>
                        Delivery Progress
                    </div>

                    <div className="tracking-timeline">
                        <div className="tracking-step completed">
                            <div className="tracking-step-title">Order Picked Up</div>
                            <div className="tracking-step-detail">3:10 PM — Seller confirmed</div>
                        </div>

                        <div className="tracking-step active">
                            <div className="tracking-step-title">In Transit</div>
                            <div className="tracking-step-detail">3 km away from you</div>
                        </div>

                        <div className="tracking-step">
                            <div className="tracking-step-title">Out for Delivery</div>
                            <div className="tracking-step-detail">Expected 4:00 – 5:00 PM</div>
                        </div>

                        <div className="tracking-step">
                            <div className="tracking-step-title">Delivered</div>
                            <div className="tracking-step-detail">Pending</div>
                        </div>
                    </div>

                    <div style={{ marginTop: 24, padding: 14, background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>
                            Driver Details
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                                width: 36, height: 36, borderRadius: 8,
                                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-violet))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', fontSize: 14, fontWeight: 600
                            }}>RK</div>
                            <div>
                                <div style={{ fontSize: 14, fontWeight: 600 }}>Ravi K.</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                    ⭐ 4.8 · 312 deliveries · 95% on-time
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <button style={{
                            flex: 1, padding: 9, fontSize: 12, fontWeight: 600,
                            fontFamily: 'Inter, sans-serif', color: 'var(--accent-primary)',
                            background: 'var(--accent-blue-light)', border: 'none',
                            borderRadius: 'var(--radius-sm)', cursor: 'pointer'
                        }}>📞 Call Driver</button>
                        <button style={{
                            flex: 1, padding: 9, fontSize: 12, fontWeight: 600,
                            fontFamily: 'Inter, sans-serif', color: 'var(--text-secondary)',
                            background: 'var(--bg-input)', border: '1px solid var(--border-light)',
                            borderRadius: 'var(--radius-sm)', cursor: 'pointer'
                        }}>💬 Message</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
