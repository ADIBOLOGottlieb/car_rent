import { useState, useEffect } from 'react'
import Navigation from '../../components/Navigation'
import { Reservation, fetchAdminReservations, updateReservationStatus, deleteReservation } from '../../utils/api'

const AdminReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null)

  useEffect(() => {
    loadReservations()
  }, [])

  const loadReservations = async () => {
    try {
      const data = await fetchAdminReservations()
      setReservations(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load reservations')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (reservationId: number, newStatus: Reservation['status']) => {
    try {
      await updateReservationStatus(reservationId, newStatus)
      setReservations(reservations.map(reservation =>
        reservation.id === reservationId ? { ...reservation, status: newStatus } : reservation
      ))
      setEditingReservation(null)
    } catch (err) {
      alert('Failed to update reservation status')
    }
  }

  const handleDeleteReservation = async (reservationId: number) => {
    if (!confirm('Are you sure you want to delete this reservation?')) return

    try {
      await deleteReservation(reservationId)
      setReservations(reservations.filter(reservation => reservation.id !== reservationId))
    } catch (err) {
      alert('Failed to delete reservation')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Reservations</h1>

        {loading && <div className="text-center py-8">Loading reservations...</div>}
        {error && <div className="text-center py-8 text-red-600">{error}</div>}

        {!loading && !error && (
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Car</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reservations.map((reservation) => (
                  <tr key={reservation.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{reservation.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reservation.user?.name || 'N/A'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {reservation.car ? `${reservation.car.brand} ${reservation.car.model}` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reservation.start_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reservation.end_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${reservation.total_price}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {editingReservation?.id === reservation.id ? (
                        <select
                          value={editingReservation.status}
                          onChange={(e) => setEditingReservation({ ...editingReservation, status: e.target.value as Reservation['status'] })}
                          className="border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                          <option value="completed">Completed</option>
                        </select>
                      ) : (
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          reservation.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          reservation.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {reservation.status}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {editingReservation?.id === reservation.id ? (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(reservation.id, editingReservation.status)}
                            className="text-green-600 hover:text-green-900 mr-2"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingReservation(null)}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setEditingReservation(reservation)}
                            className="text-blue-600 hover:text-blue-900 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteReservation(reservation.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminReservations
