export default function OrdersTable({ orders }) {
    if (!orders || orders.length === 0) {
        return (
            <div className="card">
                <div className="card-title" style={{ marginBottom: 16 }}>
                    <span className="card-title-icon">📋</span>
                    Evaluation History
                </div>
                <div className="empty-state">
                    <div className="empty-state-icon">📦</div>
                    <div className="empty-state-title">No evaluations yet</div>
                    <div className="empty-state-desc">
                        Submit a delivery evaluation from the Simulation page to see results here.
                    </div>
                </div>
            </div>
        )
    }

    const getBadgeColor = (decision) => {
        if (decision?.includes('Dispatch')) return 'green'
        if (decision?.includes('Delay')) return 'yellow'
        if (decision?.includes('Reassign')) return 'orange'
        return 'red'
    }

    return (
        <div className="card">
            <div className="card-header">
                <div className="card-title">
                    <span className="card-title-icon">📋</span>
                    Evaluation History
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {orders.length} evaluation{orders.length !== 1 ? 's' : ''}
                </span>
            </div>
            <div className="orders-table-wrapper">
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Customer</th>
                            <th>Seller</th>
                            <th>Driver</th>
                            <th>Route</th>
                            <th>Confidence</th>
                            <th>Decision</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, idx) => (
                            <tr key={idx}>
                                <td style={{ fontWeight: 600 }}>{orders.length - idx}</td>
                                <td>{Math.round((order.agent_scores?.customer?.score || order.customer_score || 0) * 100)}%</td>
                                <td>{Math.round((order.agent_scores?.seller?.score || order.seller_score || 0) * 100)}%</td>
                                <td>{Math.round((order.agent_scores?.driver?.score || order.driver_score || 0) * 100)}%</td>
                                <td>{Math.round((order.agent_scores?.route?.score || order.route_score || 0) * 100)}%</td>
                                <td style={{ fontWeight: 700 }}>
                                    {Math.round((order.confidence_score || 0) * 100)}%
                                </td>
                                <td>
                                    <span className={`table-badge ${getBadgeColor(order.final_decision)}`}>
                                        {order.final_decision || 'N/A'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
