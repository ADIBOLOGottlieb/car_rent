import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Navigation from '../../components/Navigation'
import { useAuth } from '../../components/AuthContext'
import { Reservation, fetchReservation, cancelReservation } from '../../utils/api'

const ReservationDetailPage = () => {
  const { user } = useAuth()
  const router = useRouter()
  const { id } = router.query
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancelLoading, setCancelLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (id && typeof id === 'string') {
      fetchReservation(parseInt(id))
        .then(setReservation)
        .catch(() => setError('Failed to load reservation'))
        .finally(() => setLoading(false))
    }
  }, [user, id, router])

  const handleCancel = async () => {
    if (!reservation || !confirm('Are you sure you want to cancel this reservation?')) return

    setCancelLoading(true)
    try {
      await cancelReservation(reservation.id)
      setReservation({ ...reservation, status: 'cancelled' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel reservation')
    } finally {
      setCancelLoading(false)
    }
  }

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

  if (!reservation) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Reservation not found</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Reservation Details</h1>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">
                  {reservation.car?.brand} {reservation.car?.model}
                </h3>
                <img
                  src={reservation.car?.image_url || '/placeholder-car.jpg'}
                  alt={`${reservation.car?.brand} ${reservation.car?.model}`}
                  className="w-full h-48 object-cover rounded-lg mt-2"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Start Date</p>
                  <p className="font-semibold">{new Date(reservation.start_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">End Date</p>
                  <p className="font-semibold">{new Date(reservation.end_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Price</p>
                  <p className="font-semibold text-blue-600">${reservation.total_price}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                    reservation.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {reservation.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-semibold">{new Date(reservation.created_at).toLocaleString()}</p>
              </div>

              {reservation.status !== 'cancelled' && (
                <div className="pt-4">
                  <button
                    onClick={handleCancel}
                    disabled={cancelLoading}
                    className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
                  >
                    {cancelLoading ? 'Cancelling...' : 'Cancel Reservation'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReservationDetailPage
