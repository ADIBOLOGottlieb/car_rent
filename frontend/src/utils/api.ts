const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export interface Car {
  id: number
  brand: string
  model: string
  year: number
  price_per_day: number
  availability_status: 'available' | 'unavailable' | 'rented'
  location_city: string
  image_url?: string
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'admin'
  created_at?: string
}

export interface Reservation {
  id: number
  user_id: number
  car_id: number
  start_date: string
  end_date: string
  total_price: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  created_at: string
  updated_at: string
  user?: User
  car?: Car
}

export interface PaymentData {
  reservation_id: number
  card_holder_name: string
  card_number: string
  expiry_month: number
  expiry_year: number
  cvv: string
}

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token')
  }
  return null
}

// Helper function for API requests
const apiRequest = async (endpoint: string, options: RequestInit = {}): Promise<any> => {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`API Error: ${response.status} - ${error}`)
  }

  return response.json()
}

// Authentication functions
export const login = async (email: string, password: string): Promise<{ user: User; token: string }> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    throw new Error('Login failed')
  }

  return response.json()
}

export const register = async (name: string, email: string, password: string, password_confirmation: string): Promise<{ user: User; token: string }> => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password, password_confirmation }),
  })

  if (!response.ok) {
    throw new Error('Registration failed')
  }

  return response.json()
}

export const logout = async (): Promise<void> => {
  await apiRequest('/auth/logout', { method: 'POST' })
}

export const getCurrentUser = async (): Promise<User> => {
  return apiRequest('/auth/me')
}

// Car functions
export const fetchCars = async (params: Record<string, string | number | boolean> = {}): Promise<PaginatedResponse<Car>> => {
  const queryString = new URLSearchParams(params as Record<string, string>).toString()
  return apiRequest(`/cars?${queryString}`)
}

export const fetchCar = async (id: number): Promise<Car> => {
  return apiRequest(`/cars/${id}`)
}

// Admin car functions
export const fetchAdminCars = async (params: Record<string, string | number | boolean> = {}): Promise<PaginatedResponse<Car>> => {
  const queryString = new URLSearchParams(params as Record<string, string>).toString()
  return apiRequest(`/admin/cars?${queryString}`)
}

export const createCar = async (carData: Omit<Car, 'id' | 'created_at' | 'updated_at'>): Promise<Car> => {
  return apiRequest('/admin/cars', {
    method: 'POST',
    body: JSON.stringify(carData),
  })
}

export const updateCar = async (id: number, carData: Partial<Omit<Car, 'id' | 'created_at' | 'updated_at'>>): Promise<Car> => {
  return apiRequest(`/admin/cars/${id}`, {
    method: 'PUT',
    body: JSON.stringify(carData),
  })
}

export const deleteCar = async (id: number): Promise<void> => {
  return apiRequest(`/admin/cars/${id}`, {
    method: 'DELETE',
  })
}

// Reservation functions
export const fetchReservations = async (): Promise<Reservation[]> => {
  return apiRequest('/reservations')
}

export const fetchReservation = async (id: number): Promise<Reservation> => {
  return apiRequest(`/reservations/${id}`)
}

export const createReservation = async (carId: number, startDate: string, endDate: string): Promise<Reservation> => {
  return apiRequest('/reservations', {
    method: 'POST',
    body: JSON.stringify({
      car_id: carId,
      start_date: startDate,
      end_date: endDate,
    }),
  })
}
export const cancelReservation = async (id: number): Promise<void> => {
  return apiRequest(`/reservations/${id}`, {
    method: 'DELETE',
  })
}


// Admin reservation functions
export const fetchAdminReservations = async (): Promise<Reservation[]> => {
  return apiRequest('/admin/reservations')
}

export const updateReservationStatus = async (id: number, status: Reservation['status']): Promise<Reservation> => {
  return apiRequest(`/admin/reservations/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  })
}

export const deleteReservation = async (id: number): Promise<void> => {
  return apiRequest(`/admin/reservations/${id}`, {
    method: 'DELETE',
  })
}

// Admin user functions
export const fetchAdminUsers = async (): Promise<User[]> => {
  return apiRequest('/admin/users')
}

export const updateUser = async (id: number, userData: Partial<User>): Promise<User> => {
  return apiRequest(`/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  })
}

export const deleteUser = async (id: number): Promise<void> => {
  return apiRequest(`/admin/users/${id}`, {
    method: 'DELETE',
  })
}

// Payment functions
export const processPayment = async (paymentData: PaymentData): Promise<any> => {
  return apiRequest('/payments/process', {
    method: 'POST',
    body: JSON.stringify(paymentData),
  })
}

// Admin statistics
export const fetchAdminStatistics = async (): Promise<any> => {
  return apiRequest('/admin/statistics')
}

// Alias for backward compatibility
export const fetchAllCars = fetchAdminCars
export const fetchAllUsers = fetchAdminUsers
export const fetchAllReservations = fetchAdminReservations
