import { useNavigate } from 'react-router-dom'

const mockOrders = [
    {
        id: '#4821',
        estimated: 'Today, 3:00 – 5:00 PM',
        status: 'On Track',
        statusClass: 'status-on-track',
        seller: 'QuickBite Restaurant',
        driver: 'Mike R.'
    },
    {
        id: '#4819',
        estimated: 'Today, 5:00 – 7:00 PM',
        status: 'Delayed',
        statusClass: 'status-delayed',
        seller: 'Fresh Market Store',
        driver: 'Sarah L.'
    },
    {
        id: '#4815',
        estimated: 'Tomorrow, 9:00 – 11:00 AM',
        status: 'Scheduled',
        statusClass: 'status-on-track',
        seller: 'TechGadgets Hub',
        driver: 'Pending'
    },
    {
        id: '#4810',
        estimated: 'Tomorrow, 1:00 – 3:00 PM',
        status: 'At Risk',
        statusClass: 'status-at-risk',
        seller: 'Home Essentials',
        driver: 'Tom K.'
    }
]

export default function HomePage({ user }) {
    const navigate = useNavigate()

    return (
        <div>
            <div className="page-header">
                <div className="page-header-row">
                    <h1 className="page-title">Welcome back, {user?.name || 'User'}</h1>
                </div>
                <p className="page-subtitle">Manage your deliveries and track orders in real-time</p>
            </div>

            {/* Active Orders */}
            <div className="card-header" style={{ marginBottom: 14 }}>
                <div className="card-title">
                    <span className="card-title-icon">📦</span>
                    Active Orders
                </div>
            </div>

            <div className="active-orders">
                {mockOrders.map(order => (
                    <div key={order.id} className="card order-card" onClick={() => navigate('/tracking')}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div className="order-card-id">Order {order.id}</div>
                                <div className="order-card-meta">
                                    Estimated: {order.estimated}
                                </div>
                            </div>
                            <span className={`order-card-status ${order.statusClass}`}>
                                {order.status}
                            </span>
                        </div>
                        <div className="order-card-meta" style={{ marginBottom: 0 }}>
                            Seller: {order.seller} · Driver: {order.driver}
                        </div>
                        <button className="order-card-action" onClick={e => { e.stopPropagation(); navigate('/tracking'); }}>
                            Track My Delivery
                        </button>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="card-header" style={{ marginBottom: 14 }}>
                <div className="card-title">
                    <span className="card-title-icon">⚡</span>
                    Quick Actions
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
                <button className="card" style={{ cursor: 'pointer', textAlign: 'center', border: '1.5px solid var(--border-light)' }}
                    onClick={() => navigate('/simulate')}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>🧪</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>New Evaluation</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Simulate delivery confidence</div>
                </button>
                <button className="card" style={{ cursor: 'pointer', textAlign: 'center', border: '1.5px solid var(--border-light)' }}
                    onClick={() => navigate('/time-slots')}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>📅</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Schedule Delivery</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>AI-recommended time slots</div>
                </button>
                <button className="card" style={{ cursor: 'pointer', textAlign: 'center', border: '1.5px solid var(--border-light)' }}
                    onClick={() => navigate('/dashboard')}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>📊</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Confidence Dashboard</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>View agent analysis</div>
                </button>
            </div>
        </div>
    )
}
