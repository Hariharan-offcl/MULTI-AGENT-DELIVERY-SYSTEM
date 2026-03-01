import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_URL = 'http://localhost:3000'

const defaultValues = {
    past_missed_deliveries: 1,
    preferred_time_window: '09:00-17:00',
    current_time: '12:00',
    historical_success_rate: 0.85,
    customer_name: 'Alice Johnson',
    avg_prep_time: 20,
    current_order_load: 3,
    historical_delay_rate: 0.10,
    on_time_rate: 0.90,
    cancellation_rate: 0.05,
    delivery_success_rate: 0.92,
    distance: 10,
    traffic_index: 0.30,
    weather_risk: 0.10,
    route_delay_probability: 0.15
}

export default function SimulationForm({ onResult }) {
    const [form, setForm] = useState(defaultValues)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        try {
            const payload = {
                ...form,
                past_missed_deliveries: parseInt(form.past_missed_deliveries),
                avg_prep_time: parseFloat(form.avg_prep_time),
                current_order_load: parseInt(form.current_order_load),
                historical_success_rate: parseFloat(form.historical_success_rate),
                historical_delay_rate: parseFloat(form.historical_delay_rate),
                on_time_rate: parseFloat(form.on_time_rate),
                cancellation_rate: parseFloat(form.cancellation_rate),
                delivery_success_rate: parseFloat(form.delivery_success_rate),
                distance: parseFloat(form.distance),
                traffic_index: parseFloat(form.traffic_index),
                weather_risk: parseFloat(form.weather_risk),
                route_delay_probability: parseFloat(form.route_delay_probability)
            }
            const response = await axios.post(`${API_URL}/evaluate-delivery`, payload)
            onResult(response.data)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Failed to evaluate. Ensure both backend services are running.')
        } finally {
            setLoading(false)
        }
    }

    const Slider = ({ label, field, value }) => (
        <div className="form-slider-group">
            <div className="form-slider-header">
                <label className="form-label">{label}</label>
                <span className="form-slider-value">{(value * 100).toFixed(0)}%</span>
            </div>
            <input className="form-slider" type="range" min="0" max="1" step="0.01"
                value={value} onChange={e => update(field, parseFloat(e.target.value))} />
        </div>
    )

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Order Simulation</h1>
                <p className="page-subtitle">Configure delivery parameters and evaluate confidence score</p>
            </div>

            {error && (
                <div className="card" style={{ marginBottom: 16, borderColor: 'var(--color-red)', background: 'var(--color-red-bg)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-red)', fontSize: 13 }}>
                        <span>⚠️</span> {error}
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-layout">
                    {/* Customer */}
                    <div className="card form-section">
                        <div className="form-section-accent customer" />
                        <div className="form-section-title"><span className="form-section-icon">👤</span> Customer Intelligence</div>
                        <div className="form-group">
                            <label className="form-label">Customer Name</label>
                            <input className="form-input" type="text" value={form.customer_name} onChange={e => update('customer_name', e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Past Missed Deliveries</label>
                            <input className="form-input" type="number" min="0" max="20" value={form.past_missed_deliveries} onChange={e => update('past_missed_deliveries', e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Preferred Time Window</label>
                            <input className="form-input" type="text" value={form.preferred_time_window} onChange={e => update('preferred_time_window', e.target.value)} placeholder="e.g. 09:00-17:00" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Current Time</label>
                            <input className="form-input" type="text" value={form.current_time} onChange={e => update('current_time', e.target.value)} placeholder="e.g. 12:00" />
                        </div>
                        <Slider label="Historical Success Rate" field="historical_success_rate" value={form.historical_success_rate} />
                    </div>

                    {/* Seller */}
                    <div className="card form-section">
                        <div className="form-section-accent seller" />
                        <div className="form-section-title"><span className="form-section-icon">🏪</span> Seller Readiness</div>
                        <div className="form-group">
                            <label className="form-label">Avg Prep Time (min)</label>
                            <input className="form-input" type="number" min="1" max="120" value={form.avg_prep_time} onChange={e => update('avg_prep_time', e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Current Order Load</label>
                            <input className="form-input" type="number" min="0" max="30" value={form.current_order_load} onChange={e => update('current_order_load', e.target.value)} />
                        </div>
                        <Slider label="Historical Delay Rate" field="historical_delay_rate" value={form.historical_delay_rate} />
                    </div>

                    {/* Driver */}
                    <div className="card form-section">
                        <div className="form-section-accent driver" />
                        <div className="form-section-title"><span className="form-section-icon">🚗</span> Driver Reliability</div>
                        <Slider label="On-Time Rate" field="on_time_rate" value={form.on_time_rate} />
                        <Slider label="Cancellation Rate" field="cancellation_rate" value={form.cancellation_rate} />
                        <Slider label="Delivery Success Rate" field="delivery_success_rate" value={form.delivery_success_rate} />
                    </div>

                    {/* Route */}
                    <div className="card form-section">
                        <div className="form-section-accent route" />
                        <div className="form-section-title"><span className="form-section-icon">🗺️</span> Route Intelligence</div>
                        <div className="form-group">
                            <label className="form-label">Distance (km)</label>
                            <input className="form-input" type="number" min="0.5" max="100" step="0.5" value={form.distance} onChange={e => update('distance', e.target.value)} />
                        </div>
                        <Slider label="Traffic Index" field="traffic_index" value={form.traffic_index} />
                        <Slider label="Weather Risk" field="weather_risk" value={form.weather_risk} />
                        <Slider label="Route Delay Probability" field="route_delay_probability" value={form.route_delay_probability} />
                    </div>

                    <div className="submit-section">
                        <button type="submit" className="submit-btn" disabled={loading}>
                            {loading ? <><div className="spinner" /> Evaluating...</> : <>🚀 Evaluate Delivery</>}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}
