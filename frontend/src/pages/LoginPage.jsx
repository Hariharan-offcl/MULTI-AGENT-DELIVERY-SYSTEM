import { useState } from 'react'

export default function LoginPage({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        onLogin({ email, name: email.split('@')[0] || 'User' })
    }

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-logo">
                        <div className="login-logo-icon">📦</div>
                        <h1 className="login-title">DeliveryIQ</h1>
                        <p className="login-subtitle">AI-Powered Delivery Intelligence</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="login-field">
                            <label className="login-label">Phone / Email</label>
                            <input
                                className="login-input"
                                type="text"
                                placeholder="Enter your email or phone"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="login-field">
                            <label className="login-label">Password</label>
                            <input
                                className="login-input"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="login-btn">Login</button>
                    </form>

                    <div className="login-forgot">
                        <a href="#">Forgot Password?</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
