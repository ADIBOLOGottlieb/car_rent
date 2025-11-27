import type { NextPage } from 'next'
import { useRouter } from 'next/router'
import Navigation from '../components/Navigation'

const Home: NextPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Find Your Perfect Ride
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Discover the best cars for your journey. Book now and hit the road with ease.
          </p>

          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 max-w-2xl mx-auto">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pickup-date" className="block text-sm font-medium text-gray-700 mb-1">
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    id="pickup-date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="return-date" className="block text-sm font-medium text-gray-700 mb-1">
                    Return Date
                  </label>
                  <input
                    type="date"
                    id="return-date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    placeholder="Enter city"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="car-type" className="block text-sm font-medium text-gray-700 mb-1">
                    Car Type
                  </label>
                  <select
                    id="car-type"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select car type</option>
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="hatchback">Hatchback</option>
                    <option value="luxury">Luxury</option>
                    <option value="truck">Truck</option>
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const city = (document.getElementById('city') as HTMLInputElement)?.value || ''
                  const carType = (document.getElementById('car-type') as HTMLSelectElement)?.value || ''
                  const params = new URLSearchParams()
                  if (city) params.set('city', city)
                  if (carType && carType !== '') params.set('brand', carType) // map car-type to brand
                  router.push(`/cars?${params.toString()}`)
                }}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium"
              >
                Search Cars
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
