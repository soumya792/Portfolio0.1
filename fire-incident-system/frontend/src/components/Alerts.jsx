import React from 'react'

export default function Alerts(){
  const alerts = [
    { id: 1, text: '4 extinguishers due for inspection in Sector 7', type: 'warning' },
    { id: 2, text: 'Fire alarm inspection overdue at Office Tower B', type: 'danger' },
    { id: 3, text: 'Hydrant maintenance scheduled for 2026-08-20', type: 'info' },
  ]

  return (
    <div className="detail-card">
      <div className="detail-card-header">
        <strong>Maintenance Alerts</strong>
        <small className="muted">Action items requiring attention</small>
      </div>

      <ul className="alerts-list">
        {alerts.map(a => (
          <li key={a.id} className={`alert-row ${a.type}`}>
            <div className="alert-text">{a.text}</div>
            <div className="alert-action"><button className="button-primary">View</button></div>
          </li>
        ))}
      </ul>
    </div>
  )
}
