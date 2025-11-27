# Car Rental API Documentation

This document provides comprehensive documentation for the REST API endpoints of the Car Rental website. The API is built with Laravel and uses JWT for authentication.

## Base URL
```
http://localhost:8000/api
```

## Authentication
The API uses JWT (JSON Web Token) for authentication. Include the token in the `Authorization` header as `Bearer {token}`.

### Rate Limiting
- Authentication endpoints: 60 requests per minute
- Protected endpoints: 100 requests per minute

## Error Response Format
All error responses follow this format:
```json
{
  "error": "Error message"
}
```

Validation errors:
```json
{
  "field_name": ["Error message"]
}
```

## Endpoints

### Authentication

#### Register User
- **Method**: POST
- **Path**: `/auth/register`
- **Description**: Register a new user account
- **Parameters**: None
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "role": "user" // optional, defaults to "user"
}
```
- **Response (201)**:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z"
  },
  "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```
- **Authentication**: None
- **Validation Rules**:
  - name: required, string, max 255
  - email: required, string, email, max 255, unique
  - password: required, string, min 6, confirmed
  - role: optional, string, in: user,admin

#### Login
- **Method**: POST
- **Path**: `/auth/login`
- **Description**: Authenticate user and get JWT token
- **Parameters**: None
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response (200)**:
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```
- **Error (401)**:
```json
{
  "error": "Invalid credentials"
}
```
- **Authentication**: None
- **Validation Rules**:
  - email: required, string, email, max 255
  - password: required, string, min 6

#### Logout
- **Method**: POST
- **Path**: `/auth/logout`
- **Description**: Invalidate the current JWT token
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
{
  "message": "Successfully logged out"
}
```
- **Authentication**: JWT required

#### Get Authenticated User
- **Method**: GET
- **Path**: `/auth/me`
- **Description**: Get current authenticated user information
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z"
}
```
- **Authentication**: JWT required

### Cars

#### List Cars
- **Method**: GET
- **Path**: `/cars`
- **Description**: Get paginated list of cars with optional filters
- **Parameters** (query):
  - `city` (string): Filter by location city
  - `brand` (string): Filter by brand
  - `price_min` (numeric): Minimum price per day
  - `price_max` (numeric): Maximum price per day
  - `available` (boolean): If true, only show available cars
  - `per_page` (integer): Items per page (default: 10)
- **Request Body**: None
- **Response (200)**:
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "brand": "Toyota",
      "model": "Camry",
      "year": 2020,
      "price_per_day": "50.00",
      "availability_status": "available",
      "location_city": "New York",
      "image_url": "https://example.com/car.jpg",
      "created_at": "2025-11-21T16:00:00.000000Z",
      "updated_at": "2025-11-21T16:00:00.000000Z"
    }
  ],
  "first_page_url": "http://localhost:8000/api/cars?page=1",
  "from": 1,
  "last_page": 1,
  "last_page_url": "http://localhost:8000/api/cars?page=1",
  "next_page_url": null,
  "path": "http://localhost:8000/api/cars",
  "per_page": 10,
  "prev_page_url": null,
  "to": 1,
  "total": 1
}
```
- **Authentication**: JWT required

#### Get Car Details
- **Method**: GET
- **Path**: `/cars/{id}`
- **Description**: Get details of a specific car
- **Parameters**:
  - `id` (integer): Car ID
- **Request Body**: None
- **Response (200)**:
```json
{
  "id": 1,
  "brand": "Toyota",
  "model": "Camry",
  "year": 2020,
  "price_per_day": "50.00",
  "availability_status": "available",
  "location_city": "New York",
  "image_url": "https://example.com/car.jpg",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z"
}
```
- **Error (404)**:
```json
{
  "error": "Car not found"
}
```
- **Authentication**: JWT required

### Reservations

#### List User Reservations
- **Method**: GET
- **Path**: `/reservations`
- **Description**: Get list of current user's reservations
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
[
  {
    "id": 1,
    "user_id": 1,
    "car_id": 1,
    "start_date": "2025-11-25",
    "end_date": "2025-11-27",
    "total_price": "100.00",
    "status": "pending",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z",
    "car": {
      "id": 1,
      "brand": "Toyota",
      "model": "Camry",
      "year": 2020,
      "price_per_day": "50.00",
      "availability_status": "available",
      "location_city": "New York",
      "image_url": "https://example.com/car.jpg"
    }
  }
]
```
- **Authentication**: JWT required

#### Create Reservation
- **Method**: POST
- **Path**: `/reservations`
- **Description**: Create a new reservation for the authenticated user
- **Parameters**: None
- **Request Body**:
```json
{
  "car_id": 1,
  "start_date": "2025-11-25",
  "end_date": "2025-11-27"
}
```
- **Response (201)**:
```json
{
  "id": 1,
  "user_id": 1,
  "car_id": 1,
  "start_date": "2025-11-25",
  "end_date": "2025-11-27",
  "total_price": "100.00",
  "status": "pending",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z",
  "car": {
    "id": 1,
    "brand": "Toyota",
    "model": "Camry",
    "year": 2020,
    "price_per_day": "50.00",
    "availability_status": "available",
    "location_city": "New York",
    "image_url": "https://example.com/car.jpg"
  }
}
```
- **Error (400)**:
```json
{
  "error": "Car is not available for reservation"
}
```
or
```json
{
  "error": "Car is already reserved for the selected dates"
}
```
- **Authentication**: JWT required
- **Validation Rules**:
  - car_id: required, exists in cars table
  - start_date: required, date, after today
  - end_date: required, date, after start_date

#### Get Reservation Details
- **Method**: GET
- **Path**: `/reservations/{id}`
- **Description**: Get details of a specific reservation (user's own)
- **Parameters**:
  - `id` (integer): Reservation ID
- **Request Body**: None
- **Response (200)**:
```json
{
  "id": 1,
  "user_id": 1,
  "car_id": 1,
  "start_date": "2025-11-25",
  "end_date": "2025-11-27",
  "total_price": "100.00",
  "status": "pending",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z",
  "car": {
    "id": 1,
    "brand": "Toyota",
    "model": "Camry",
    "year": 2020,
    "price_per_day": "50.00",
    "availability_status": "available",
    "location_city": "New York",
    "image_url": "https://example.com/car.jpg"
  }
}
```
- **Error (404)**:
```json
{
  "error": "Reservation not found"
}
```
- **Authentication**: JWT required

#### Update Reservation
- **Method**: PUT
- **Path**: `/reservations/{id}`
- **Description**: Update reservation status (currently only allows cancelling)
- **Parameters**:
  - `id` (integer): Reservation ID
- **Request Body**:
```json
{
  "status": "cancelled"
}
```
- **Response (200)**:
```json
{
  "id": 1,
  "user_id": 1,
  "car_id": 1,
  "start_date": "2025-11-25",
  "end_date": "2025-11-27",
  "total_price": "100.00",
  "status": "cancelled",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z",
  "car": {
    "id": 1,
    "brand": "Toyota",
    "model": "Camry",
    "year": 2020,
    "price_per_day": "50.00",
    "availability_status": "available",
    "location_city": "New York",
    "image_url": "https://example.com/car.jpg"
  }
}
```
- **Error (400)**:
```json
{
  "error": "Cannot cancel this reservation"
}
```
- **Authentication**: JWT required
- **Validation Rules**:
  - status: required, string, in: cancelled

### Payments

#### Process Payment
- **Method**: POST
- **Path**: `/payments/process`
- **Description**: Process payment for a reservation (currently simulated)
- **Parameters**: None
- **Request Body**:
```json
{
  "reservation_id": 1,
  "amount": 100.00,
  "payment_method": "stripe"
}
```
- **Response (200)**:
```json
{
  "message": "Payment processed successfully",
  "payment": {
    "id": 1,
    "reservation_id": 1,
    "amount": "100.00",
    "payment_method": "stripe",
    "transaction_id": "simulated_1234567890",
    "status": "completed",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z"
  }
}
```
- **Error (400)**:
```json
{
  "error": "Payment already processed"
}
```
- **Authentication**: JWT required
- **Validation Rules**:
  - reservation_id: required, exists in reservations table
  - amount: required, numeric, min 0
  - payment_method: required, string, in: stripe

### User Profile

#### Update Profile
- **Method**: PUT
- **Path**: `/users/profile`
- **Description**: Update authenticated user's profile
- **Parameters**: None
- **Request Body** (all fields optional):
```json
{
  "name": "John Smith",
  "email": "johnsmith@example.com",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```
- **Response (200)**:
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "name": "John Smith",
    "email": "johnsmith@example.com",
    "role": "user",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z"
  }
}
```
- **Authentication**: JWT required
- **Validation Rules**:
  - name: optional, string, max 255
  - email: optional, string, email, max 255, unique (excluding current user)
  - password: optional, string, min 6, confirmed

### Admin Endpoints

#### List Cars (Admin)
- **Method**: GET
- **Path**: `/admin/cars`
- **Description**: Get paginated list of all cars (admin view)
- **Parameters**: Same as user cars endpoint
- **Request Body**: None
- **Response**: Same as user cars endpoint
- **Authentication**: JWT required, admin role

#### Create Car (Admin)
- **Method**: POST
- **Path**: `/admin/cars`
- **Description**: Create a new car
- **Parameters**: None
- **Request Body**:
```json
{
  "brand": "Toyota",
  "model": "Camry",
  "year": 2020,
  "price_per_day": 50.00,
  "availability_status": "available",
  "location_city": "New York",
  "image_url": "https://example.com/car.jpg"
}
```
- **Response (201)**:
```json
{
  "id": 1,
  "brand": "Toyota",
  "model": "Camry",
  "year": 2020,
  "price_per_day": "50.00",
  "availability_status": "available",
  "location_city": "New York",
  "image_url": "https://example.com/car.jpg",
  "created_at": "2025-11-21T16:00:00.000000Z",
  "updated_at": "2025-11-21T16:00:00.000000Z"
}
```
- **Authentication**: JWT required, admin role
- **Validation Rules**:
  - brand: required, string, max 255
  - model: required, string, max 255
  - year: required, integer, min 1900, max current year + 1
  - price_per_day: required, numeric, min 0
  - availability_status: optional, string, in: available,rented,maintenance
  - location_city: required, string, max 255
  - image_url: optional, URL

#### Get Car Details (Admin)
- **Method**: GET
- **Path**: `/admin/cars/{id}`
- **Description**: Get details of a specific car
- **Parameters**:
  - `id` (integer): Car ID
- **Request Body**: None
- **Response**: Same as user car details
- **Authentication**: JWT required, admin role

#### Update Car (Admin)
- **Method**: PUT
- **Path**: `/admin/cars/{id}`
- **Description**: Update a car
- **Parameters**:
  - `id` (integer): Car ID
- **Request Body**: Same as create, all fields optional
- **Response (200)**: Updated car object
- **Authentication**: JWT required, admin role

#### Delete Car (Admin)
- **Method**: DELETE
- **Path**: `/admin/cars/{id}`
- **Description**: Delete a car
- **Parameters**:
  - `id` (integer): Car ID
- **Request Body**: None
- **Response (200)**:
```json
{
  "message": "Car deleted successfully"
}
```
- **Authentication**: JWT required, admin role

#### List All Reservations (Admin)
- **Method**: GET
- **Path**: `/admin/reservations`
- **Description**: Get list of all reservations
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
[
  {
    "id": 1,
    "user_id": 1,
    "car_id": 1,
    "start_date": "2025-11-25",
    "end_date": "2025-11-27",
    "total_price": "100.00",
    "status": "pending",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "car": {
      "id": 1,
      "brand": "Toyota",
      "model": "Camry",
      "year": 2020,
      "price_per_day": "50.00",
      "availability_status": "available",
      "location_city": "New York",
      "image_url": "https://example.com/car.jpg"
    }
  }
]
```
- **Authentication**: JWT required, admin role

#### Update Reservation Status (Admin)
- **Method**: PUT
- **Path**: `/admin/reservations/{id}`
- **Description**: Update reservation status
- **Parameters**:
  - `id` (integer): Reservation ID
- **Request Body**:
```json
{
  "status": "confirmed"
}
```
- **Response (200)**: Updated reservation with user and car relations
- **Authentication**: JWT required, admin role
- **Validation Rules**:
  - status: required, string, in: pending,confirmed,cancelled

#### List All Users (Admin)
- **Method**: GET
- **Path**: `/admin/users`
- **Description**: Get list of all users
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2025-11-21T16:00:00.000000Z",
    "updated_at": "2025-11-21T16:00:00.000000Z"
  }
]
```
- **Authentication**: JWT required, admin role

#### Get Dashboard Statistics (Admin)
- **Method**: GET
- **Path**: `/admin/statistics`
- **Description**: Get dashboard statistics
- **Parameters**: None
- **Request Body**: None
- **Response (200)**:
```json
{
  "total_cars": 10,
  "available_cars": 8,
  "total_reservations": 5,
  "pending_reservations": 2,
  "confirmed_reservations": 2,
  "cancelled_reservations": 1,
  "total_users": 20,
  "admin_users": 2
}
```
- **Authentication**: JWT required, admin role
