import { useState } from 'react'
import {
  Flame,
  Shield,
  Navigation,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react'
import './App.css'

export default function App() {
  const [activeRole, setActiveRole] = useState('admin')
  const [submitted, setSubmitted] = useState(false)
  const [location, setLocation] = useState('')
  const [incidents, setIncidents] = useState([
    {
      id: 101,
      location: 'Sector 4, Main Market',
      type: 'Building Fire',
      status: 'Dispatched',
      severity: 'High',
    },
    {
      id: 102,
      location: 'Greenwood Apartments',
      type: 'Electrical Smoke',
      status: 'Under Control',
      severity: 'Medium',
    },
  ])

  const handleSOS = (e) => {
    e.preventDefault()
    if (!location) return
    setIncidents([
      {
        id: Date.now().toString().slice(-3),
        location,
        type: 'Building Fire',
        status: 'Dispatched',
        severity: 'High',
      },
      ...incidents,
    ])
    setSubmitted(true)
  }

  return (
    <div className="app-shell">
      <div className="panel">
        <div className="panel-header">
          <div className="brand">
            <Flame className="icon-large" />
            <span>Fire Incident System (Live Demo)</span>
          </div>
          <div className="role-switcher">
            <button
              type="button"
              onClick={() => setActiveRole('admin')}
              className={activeRole === 'admin' ? 'active' : ''}
            >
              Admin View
            </button>
            <button
              type="button"
              onClick={() => setActiveRole('officer')}
              className={activeRole === 'officer' ? 'active' : ''}
            >
              Fire Officer
            </button>
            <button
              type="button"
              onClick={() => setActiveRole('public')}
              className={activeRole === 'public' ? 'active' : ''}
            >
              Public SOS
            </button>
          </div>
        </div>

        <div className="panel-body">
          {activeRole === 'admin' && (
            <section className="section admin-view">
              <div className="section-header">
                <h3>
                  <Shield className="icon-small" /> Admin Command Dashboard
                </h3>
                <span className="badge">Live Sync</span>
              </div>
              <div className="stats-grid">
                <div className="stat-card">
                  <p>Total Incidents</p>
                  <strong>{incidents.length}</strong>
                </div>
                <div className="stat-card">
                  <p>Units Dispatched</p>
                  <strong>06 Trucks</strong>
                </div>
                <div className="stat-card">
                  <p>Avg Response</p>
                  <strong>5.5 mins</strong>
                </div>
              </div>
              <div className="incident-stream">
                <p className="section-title">Active Incident Stream</p>
                {incidents.map((inc) => (
                  <div key={inc.id} className="incident-row">
                    <div>
                      <p>#{inc.id} - {inc.location}</p>
                      <span>{inc.type}</span>
                    </div>
                    <strong>{inc.status}</strong>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeRole === 'officer' && (
            <section className="section officer-view">
              <div className="officer-card">
                <div>
                  <span className="badge small">Active Task</span>
                  <h4>{incidents[0]?.location || 'Sector 4, Main Market'}</h4>
                  <p>Hazard: Gas Cylinders Onsite</p>
                </div>
                <button type="button">GPS Route</button>
              </div>
              <div className="action-grid">
                <button>En Route</button>
                <button>Arrived Onsite</button>
                <button>Under Control</button>
                <button>Extinguished</button>
              </div>
            </section>
          )}

          {activeRole === 'public' && (
            <section className="section public-view">
              <div className="public-card">
                <AlertTriangle className="icon-large" />
                <h4>Report Emergency Incident</h4>
                {submitted ? (
                  <div className="notification">
                    <CheckCircle className="icon-small" /> SOS Alert Sent! Emergency Dispatched.
                  </div>
                ) : (
                  <form onSubmit={handleSOS} className="sos-form">
                    <input
                      type="text"
                      placeholder="Enter location / street..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                    <button type="submit">Send Emergency SOS</button>
                  </form>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
