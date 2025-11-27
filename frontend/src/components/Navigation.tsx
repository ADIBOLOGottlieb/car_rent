import { useAuth } from './AuthContext'

const Navigation = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-800">CarRental</h1>
          </div>
          <div className="flex items-center space-x-4">
            <a href="/" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Home</a>
            <a href="/cars" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Cars</a>
            {user ? (
              <>
                <a href="/reservations" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">My Reservations</a>
                {user.role === 'admin' && (
                  <a href="/admin/dashboard" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Admin Panel</a>
                )}
                <span className="text-gray-600 px-3 py-2 text-sm">Welcome, {user.name}</span>
                <button
                  onClick={logout}
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <a href="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Login</a>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
