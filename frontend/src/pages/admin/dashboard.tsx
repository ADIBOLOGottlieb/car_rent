import { useState, useEffect } from 'react'
import Navigation from '../../components/Navigation'
import { fetchAdminStatistics } from '../../utils/api'

interface Statistics {
  total_cars: number
  total_reservations: number
  total_users: number
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<Statistics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchAdminStatistics()
        setStats(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load statistics')
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        {loading && <div className="text-center py-8">Loading statistics...</div>}
        {error && <div className="text-center py-8 text-red-600">{error}</div>}

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Cars</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.total_cars}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Reservations</h3>
              <p className="text-3xl font-bold text-green-600">{stats.total_reservations}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-purple-600">{stats.total_users}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
