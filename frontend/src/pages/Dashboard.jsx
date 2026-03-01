import ScoreCard from '../components/ScoreCard'
import ConfidenceMeter from '../components/ConfidenceMeter'
import OrdersTable from '../components/OrdersTable'

export default function Dashboard({ result, orders }) {
    const agents = result?.agent_scores

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Delivery Confidence Dashboard</h1>
                <p className="page-subtitle">Multi-agent delivery confidence analysis and scoring</p>
            </div>

            {/* Confidence + Decision */}
            <div className="confidence-panel">
                <ConfidenceMeter
                    score={result?.confidence_score}
                    decision={result?.final_decision}
                    decisionColor={result?.decision_color}
                />
            </div>

            {/* Agent Scores */}
            <div className="card-header" style={{ marginBottom: 12 }}>
                <div className="card-title">
                    <span className="card-title-icon">🤖</span>
                    Agent Scores
                </div>
            </div>

            <div className="scores-grid">
                <ScoreCard agent="customer" icon="👤" label="Customer" score={agents?.customer?.score} />
                <ScoreCard agent="seller" icon="🏪" label="Seller" score={agents?.seller?.score} />
                <ScoreCard agent="driver" icon="🚗" label="Driver" score={agents?.driver?.score} />
                <ScoreCard agent="route" icon="🗺️" label="Route" score={agents?.route?.score} />
            </div>

            {/* Agent Scores Bar List (compact alternative view) */}
            {result && (
                <div className="card result-enter" style={{ marginBottom: 20 }}>
                    <div className="card-title" style={{ marginBottom: 12 }}>
                        <span className="card-title-icon">📊</span>
                        Score Breakdown
                    </div>
                    <div className="agent-scores-list">
                        {[
                            { name: 'Customer', score: agents?.customer?.score, color: 'var(--accent-primary)' },
                            { name: 'Seller', score: agents?.seller?.score, color: 'var(--accent-teal)' },
                            { name: 'Route', score: agents?.route?.score, color: 'var(--accent-warm)' },
                            { name: 'Driver', score: agents?.driver?.score, color: 'var(--accent-violet)' },
                        ].map((item, i) => (
                            <div key={i} className="agent-score-row">
                                <span className="agent-score-name">{item.name}</span>
                                <div className="agent-score-bar-wrapper">
                                    <div className="agent-score-bar" style={{
                                        width: `${Math.round((item.score || 0) * 100)}%`,
                                        background: item.color
                                    }} />
                                </div>
                                <span className="agent-score-value">{Math.round((item.score || 0) * 100)}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Conversational AI */}
            {result?.conversational && (
                <div className="card result-enter" style={{ marginBottom: 20 }}>
                    <div className="card-title" style={{ marginBottom: 12 }}>
                        <span className="card-title-icon">💬</span>
                        AI Communication
                    </div>
                    <div className="conversational-message">{result.conversational.message}</div>
                    <div className="action-chips">
                        {result.conversational.suggested_actions?.map((action, i) => (
                            <span key={i} className="action-chip">→ {action}</span>
                        ))}
                    </div>
                </div>
            )}

            {/* Recommendations */}
            {result?.recommendations?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                    <div className="card-header" style={{ marginBottom: 12 }}>
                        <div className="card-title">
                            <span className="card-title-icon">💡</span>
                            Recommendations
                        </div>
                    </div>
                    <div className="recommendations-grid">
                        {result.recommendations.map((rec, i) => (
                            <div key={i} className="recommendation-item">
                                <span>📌</span>
                                <span>{rec}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Orders History */}
            <OrdersTable orders={orders} />
        </div>
    )
}
