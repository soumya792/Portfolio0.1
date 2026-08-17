import { useEffect, useState } from 'react'
import AssetCard from '../components/AssetCard'
import { fetchWithAuth } from '../utils/api'

export default function Assets() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchWithAuth('/api/assets')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch assets')
        }
        return response.json()
      })
      .then((data) => {
        setAssets(data)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <main>Loading assets...</main>
  }

  if (error) {
    return <main>Error: {error}</main>
  }

  return (
    <main>
      <section className="asset-grid">
        {assets.map((asset) => (
          <AssetCard
            key={asset.id}
            name={asset.name}
            status={asset.status}
            details={asset.details}
          />
        ))}
      </section>
    </main>
  )
}