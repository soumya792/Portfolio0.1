import React from 'react'

function Item({ name, total, operational, due, maintenance }){
  return (
    <div className="equipment-item">
      <div className="equipment-title">{name}</div>
      <div className="equipment-stats">
        <div><strong>{total}</strong><div className="muted small">Total</div></div>
        <div><strong>{operational}</strong><div className="muted small">Operational</div></div>
        <div><strong>{due}</strong><div className="muted small">Inspection Due</div></div>
        <div><strong>{maintenance}</strong><div className="muted small">Maintenance</div></div>
      </div>
    </div>
  )
}

export default function EquipmentStatus(){
  const items = [
    { name: 'Fire Extinguishers', total: 348, operational: 332, due: 12, maintenance: 4 },
    { name: 'Fire Alarms', total: 124, operational: 120, due: 2, maintenance: 1 },
    { name: 'Hydrants', total: 48, operational: 45, due: 1, maintenance: 2 },
    { name: 'Sprinkler Systems', total: 26, operational: 26, due: 0, maintenance: 0 },
    { name: 'Emergency Lights', total: 412, operational: 400, due: 8, maintenance: 5 },
  ]

  return (
    <div className="detail-card">
      <div className="detail-card-header">
        <strong>Equipment Status</strong>
        <small className="muted">Overview by category</small>
      </div>

      <div className="equipment-grid">
        {items.map(it => <Item key={it.name} {...it} />)}
      </div>
    </div>
  )
}
