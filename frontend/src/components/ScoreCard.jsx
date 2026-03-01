export default function ScoreCard({ agent, icon, label, score, reasoning }) {
    const percentage = Math.round((score || 0) * 100)

    const getColor = () => {
        switch (agent) {
            case 'customer': return 'var(--accent-primary)'
            case 'seller': return 'var(--accent-teal)'
            case 'driver': return 'var(--accent-violet)'
            case 'route': return 'var(--accent-warm)'
            default: return 'var(--accent-primary)'
        }
    }

    return (
        <div className="card score-card">
            <div className={`score-card-accent ${agent}`} />
            <div className="score-card-header">
                <div className={`score-card-icon ${agent}`}>{icon}</div>
                <span className="score-card-label">{label}</span>
            </div>
            <div className="score-card-value" style={{ color: getColor() }}>
                {percentage}%
            </div>
            <div className="score-card-bar">
                <div
                    className={`score-card-bar-fill bar-fill-${agent}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}
