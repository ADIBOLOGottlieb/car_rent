import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Navigation from '../../components/Navigation'
import { useAuth } from '../../components/AuthContext'
import { Reservation, fetchReservations } from '../../utils/api'

const ReservationsPage = () => {
  const { user } = useAuth()
  const router = useRouter()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    fetchReservations()
      .then(setReservations)
      .catch(() => setError('Failed to load reservations'))
      .finally(() => setLoading(false))
  }, [user, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Reservations</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {reservations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">You have no reservations yet.</p>
            <a
              href="/cars"
              className="mt-4 inline-block bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            >
              Browse Cars
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map((reservation) => (
              <div key={reservation.id} className="bg-white shadow-md rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {reservation.car?.brand} {reservation.car?.model}
                    </h3>
                    <p className="text-gray-600">{reservation.car?.year}</p>
                    <p className="text-gray-600">{reservation.car?.location_city}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(reservation.start_date).toLocaleDateString()} - {new Date(reservation.end_date).toLocaleDateString()}
                    </p>
                    <p className="text-lg font-bold text-blue-600">${reservation.total_price}</p>
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                      reservation.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {reservation.status}
                    </span>
                  </div>
                  <button
                    onClick={() => router.push(`/reservations/${reservation.id}`)}
                    className="bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ReservationsPage
