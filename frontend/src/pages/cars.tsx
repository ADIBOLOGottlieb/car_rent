import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Car, PaginatedResponse, fetchCars } from '../utils/api'
import Navigation from '../components/Navigation'
import { useAuth } from '../components/AuthContext'

interface Filters {
  city: string
  brand: string
  price_min: string
  price_max: string
  available: boolean
}

const CarsPage = () => {
  const router = useRouter()
  const { user } = useAuth()
  const [cars, setCars] = useState<PaginatedResponse<Car> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<Filters>({
    city: '',
    brand: '',
    price_min: '',
    price_max: '',
    available: false,
  })
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const { city, brand, price_min, price_max, available, page } = router.query
    setFilters({
      city: (city as string) || '',
      brand: (brand as string) || '',
      price_min: (price_min as string) || '',
      price_max: (price_max as string) || '',
      available: available === 'true',
    })
    setCurrentPage(parseInt((page as string) || '1', 10))
  }, [router.query])

  useEffect(() => {
    const loadCars = async () => {
      setLoading(true)
      setError(null)
      try {
        const params: Record<string, string | number | boolean> = { page: currentPage, per_page: 12 }
        if (filters.city) params.city = filters.city
        if (filters.brand) params.brand = filters.brand
        if (filters.price_min) params.price_min = filters.price_min
        if (filters.price_max) params.price_max = filters.price_max
        if (filters.available) params.available = 'true'

        const data = await fetchCars(params)
        setCars(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load cars')
      } finally {
        setLoading(false)
      }
    }

    loadCars()
  }, [filters, currentPage])

  useEffect(() => {
    const query: Record<string, string> = {}
    if (filters.city) query.city = filters.city
    if (filters.brand) query.brand = filters.brand
    if (filters.price_min) query.price_min = filters.price_min
    if (filters.price_max) query.price_max = filters.price_max
    if (filters.available) query.available = 'true'
    if (currentPage > 1) query.page = currentPage.toString()

    router.push({ pathname: '/cars', query }, undefined, { shallow: true })
  }, [filters, currentPage, router])

  const handleFilterChange = (key: keyof Filters, value: string | boolean) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex">
          {/* Filter Sidebar */}
          <div className="w-64 pr-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Filters</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter city"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                  <input
                    type="text"
                    value={filters.brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter brand"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price Min</label>
                  <input
                    type="number"
                    value={filters.price_min}
                    onChange={(e) => handleFilterChange('price_min', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Min price"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price Max</label>
                  <input
                    type="number"
                    value={filters.price_max}
                    onChange={(e) => handleFilterChange('price_max', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Max price"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.available}
                    onChange={(e) => handleFilterChange('available', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">Available only</label>
                </div>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="flex-1">
            {loading && <div className="text-center py-8">Loading...</div>}
            {error && <div className="text-center py-8 text-red-600">{error}</div>}
            {cars && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cars.data.map((car) => (
                    <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                      <img
                        src={car.image_url || '/placeholder-car.jpg'}
                        alt={`${car.brand} ${car.model}`}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="text-lg font-semibold">{car.brand} {car.model}</h3>
                        <p className="text-gray-600">{car.year}</p>
                        <p className="text-gray-600">{car.location_city}</p>
                        <p className="text-lg font-bold text-blue-600">${car.price_per_day}/day</p>
                        <p className={`text-sm ${car.availability_status === 'available' ? 'text-green-600' : 'text-red-600'}`}>
                          {car.availability_status}
                        </p>
                        {user && car.availability_status === 'available' && (
                          <button
                            onClick={() => router.push(`/reserve/${car.id}`)}
                            className="mt-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            Reserve Now
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-8 flex justify-center">
                  <div className="flex space-x-2">
                    {Array.from({ length: cars.last_page }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => {
                          // Update page in params
                          const newParams = { ...router.query, page }
                          router.push({ pathname: '/cars', query: newParams })
                        }}
                        className={`px-3 py-2 rounded-md ${
                          page === cars.current_page
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarsPage
