import DashboardCard from '../components/DashboardCard'
import IncidentTable from '../components/IncidentTable'
import EquipmentStatus from '../components/EquipmentStatus'
import Alerts from '../components/Alerts'

export default function Home() {
  const metrics = [
    { title: 'Active Incidents', value: '3', caption: 'In progress in last 24h' },
    { title: 'Inspection Due', value: '27', caption: 'Equipment due in 30 days' },
    { title: 'Open Work Orders', value: '14', caption: 'Pending assignments' },
    { title: 'Avg Response Time', value: '5.2 min', caption: 'Rolling 7 days' },
    { title: 'Teams Online', value: '6', caption: 'On duty' },
  ]

  return (
    <main>
      <section className="metric-grid">
        {metrics.map((metric) => (
          <DashboardCard key={metric.title} title={metric.title} value={metric.value} caption={metric.caption} />
        ))}
      </section>

      <section className="detail-grid" style={{marginTop:20}}>
        <div style={{gridColumn:'1 / span 2'}}>
          <IncidentTable />
        </div>

        <div>
          <EquipmentStatus />
        </div>

        <div>
          <Alerts />
        </div>
      </section>
    </main>
  )
}
