export default function ConfidenceMeter({ score, decision, decisionColor }) {
    const percentage = Math.round((score || 0) * 100)
    const radius = 65
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (percentage / 100) * circumference

    const getStrokeColor = () => {
        if (score >= 0.75) return 'var(--color-green)'
        if (score >= 0.55) return 'var(--color-yellow)'
        if (score >= 0.40) return 'var(--color-orange)'
        return 'var(--color-red)'
    }

    const getRingLabel = () => {
        if (score >= 0.75) return 'High'
        if (score >= 0.55) return 'Medium'
        if (score >= 0.40) return 'Low'
        return 'Critical'
    }

    const getDecisionIcon = () => {
        switch (decisionColor) {
            case 'green': return '✅'
            case 'yellow': return '⏳'
            case 'orange': return '🔄'
            case 'red': return '📅'
            default: return '📋'
        }
    }

    return (
        <>
            {/* Confidence Ring */}
            <div className="card confidence-ring-wrapper">
                <div className="confidence-ring-label">Confidence Score</div>
                <div className="confidence-ring-container">
                    <svg className="confidence-ring-svg" viewBox="0 0 160 160">
                        <circle className="confidence-ring-bg" cx="80" cy="80" r={radius} />
                        <circle
                            className="confidence-ring-fill"
                            cx="80" cy="80" r={radius}
                            stroke={getStrokeColor()}
                            strokeDasharray={circumference}
                            strokeDashoffset={score ? offset : circumference}
                        />
                    </svg>
                    <div className="confidence-ring-center">
                        <div className="confidence-ring-value" style={{ color: getStrokeColor() }}>
                            {percentage}
                        </div>
                        <div className="confidence-ring-sublabel" style={{ color: getStrokeColor() }}>
                            {score ? getRingLabel() : '—'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Decision + Agent Scores */}
            <div className="card">
                <div className="decision-card-inner">
                    <div className="decision-label">Decision</div>
                    <div className={`decision-badge ${decisionColor || 'yellow'}`}>
                        <span>{getDecisionIcon()}</span>
                        <span>{decision || 'Awaiting'}</span>
                    </div>
                    {score && (
                        <>
                            <div className="decision-time">{
                                score >= 0.75 ? 'Now' : score >= 0.55 ? '+15 min' : score >= 0.40 ? 'Reassign' : 'Reschedule'
                            }</div>
                            <div className="decision-time-label">{
                                score >= 0.75 ? 'Recommended' : score >= 0.55 ? 'Delay' : 'Action Required'
                            }</div>
                        </>
                    )}
                    {!score && (
                        <p className="decision-message">
                            Submit an evaluation to see the delivery confidence analysis.
                        </p>
                    )}
                </div>
            </div>
        </>
    )
}
