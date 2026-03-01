import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import Dashboard from './pages/Dashboard'
import SimulationForm from './pages/SimulationForm'
import TimeSlotsPage from './pages/TimeSlotsPage'
import TrackingPage from './pages/TrackingPage'
import './index.css'

function App() {
  const [user, setUser] = useState(null)
  const [latestResult, setLatestResult] = useState(null)
  const [orders, setOrders] = useState([])

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setLatestResult(null)
    setOrders([])
  }

  const handleEvaluationResult = (result) => {
    setLatestResult(result)
    setOrders(prev => [result, ...prev])
  }

  // Show login page if not authenticated
  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <Router>
      <div className="app-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">📦</div>
            <div>
              <div className="sidebar-logo-text">DeliveryIQ</div>
              <div className="sidebar-logo-sub">Intelligence Platform</div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="sidebar-section-label">Navigation</div>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
              <span className="nav-link-icon">🏠</span>
              <span>Home</span>
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-link-icon">📊</span>
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/simulate" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-link-icon">🧪</span>
              <span>Simulation</span>
            </NavLink>

            <div className="sidebar-section-label">Delivery</div>
            <NavLink to="/time-slots" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-link-icon">📅</span>
              <span>Time Slots</span>
            </NavLink>
            <NavLink to="/tracking" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span className="nav-link-icon">📍</span>
              <span>Live Tracking</span>
            </NavLink>
          </nav>

          <div className="sidebar-footer">
            <div className="sidebar-user">
              <div className="sidebar-avatar">
                {(user.name || 'U')[0].toUpperCase()}
              </div>
              <div className="sidebar-user-info">
                <div className="sidebar-user-name">{user.name}</div>
                <div className="sidebar-user-role">Operator</div>
              </div>
              <button className="sidebar-logout" onClick={handleLogout} title="Logout">
                ⏻
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/dashboard" element={<Dashboard result={latestResult} orders={orders} />} />
            <Route path="/simulate" element={<SimulationForm onResult={handleEvaluationResult} />} />
            <Route path="/time-slots" element={<TimeSlotsPage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
