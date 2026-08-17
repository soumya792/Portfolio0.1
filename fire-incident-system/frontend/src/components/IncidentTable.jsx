import { useEffect, useState } from 'react'
import { fetchWithAuth } from '../utils/api'

function StatusPill({ children, variant = 'neutral' }){
  return <span className={`status-pill ${variant}`}>{children}</span>
}

export default function IncidentTable(){
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchWithAuth('/api/fire-incidents')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch fire incidents')
        }
        return response.json()
      })
      .then((data) => {
        setRows(data)
      })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div className="detail-card"><div className="detail-card-header"><strong>Recent Fire Incidents</strong><small className="muted">Loading...</small></div></div>
  }

  if (error) {
    return <div className="detail-card"><div className="detail-card-header"><strong>Recent Fire Incidents</strong><small className="muted">Error: {error}</small></div></div>
  }

  return (
    <div className="detail-card">
      <div className="detail-card-header">
        <strong>Recent Fire Incidents</strong>
        <small className="muted">Latest activity across the network</small>
      </div>

      <table className="incident-table">
        <thead>
          <tr>
            <th>Incident ID</th>
            <th>Location</th>
            <th>Date &amp; Time</th>
            <th>Severity</th>
            <th>Assigned Team</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan="7" className="muted small">No fire incidents found.</td>
            </tr>
          ) : rows.map((r) => (
            <tr key={r.id ?? r.incidentId}>
              <td className="mono">{r.incidentId ?? r.id}</td>
              <td>{r.location}</td>
              <td className="muted small">{r.dateTime}</td>
              <td><StatusPill variant={r.severity === 'High' ? 'danger' : r.severity === 'Medium' ? 'warning' : 'success'}>{r.severity}</StatusPill></td>
              <td>{r.assignedTeam}</td>
              <td><StatusPill variant={r.status === 'Active' ? 'danger' : r.status === 'Contained' ? 'warning' : 'success'}>{r.status}</StatusPill></td>
              <td><button className="button-secondary">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
