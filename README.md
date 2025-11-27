# Car Rental Website

A full-stack car rental website providing a complete solution for car rental services, including user-facing features and an admin panel. Built with modern web technologies for scalability and maintainability.

## Features

### User Features
- **Modern Homepage**: Search functionality by date, city, and car type
- **Car Catalog**: Advanced filters for price, availability, and brand
- **Reservation System**: Complete booking flow with date selection
- **User Authentication**: Secure login and registration with JWT
- **Profile Management**: Update personal information and view reservation history
- **Payment Integration**: Secure payment processing (Stripe integration prepared)

### Admin Features
- **Dashboard**: Statistics and overview of system metrics
- **Car Management**: CRUD operations for car inventory
- **Client Management**: View and manage user accounts
- **Reservation Management**: Monitor and update reservation statuses
- **Analytics**: Comprehensive reporting and insights

### Technical Features
- **RESTful API**: Well-documented API endpoints
- **Security**: Input validation, rate limiting, and secure authentication
- **Responsive Design**: Mobile-friendly interface
- **Docker Support**: Containerized deployment
- **Testing**: Unit and integration tests
- **Database Seeding**: Fake data for development and testing

## Technology Stack

### Backend
- **Framework**: Laravel 12 (PHP 8.2)
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: PostgreSQL
- **Testing**: PHPUnit
- **API**: RESTful with comprehensive documentation

### Frontend
- **Framework**: Next.js (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Testing**: Jest

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Version Control**: Git
- **Package Management**: Composer (PHP), npm (Node.js)
- **CI/CD**: GitHub Actions (prepared)

### External Services
- **Payment Processing**: Stripe API (configuration prepared)
- **Database**: PostgreSQL for production data

## Installation & Setup

### Prerequisites
- Docker & Docker Compose
- Git
- Node.js 18+ (for local development)
- PHP 8.2+ (for local development)
- Composer (for local development)

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd car-rental-website
   ```

2. **Environment Configuration**:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.local.example frontend/.env.local
   ```
   Edit the `.env` files with your configuration:
   - Database credentials
   - JWT secret
   - Stripe API keys (optional)

3. **Build and start containers**:
   ```bash
   docker-compose up --build
   ```

4. **Run database migrations and seeders**:
   ```bash
   docker-compose exec backend php artisan migrate
   docker-compose exec backend php artisan db:seed
   ```

5. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Adminer (Database): http://localhost:8080

### Option 2: Local Development Setup

1. **Clone and setup backend**:
   ```bash
   git clone <repository-url>
   cd car-rental-website/backend
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   php artisan db:seed
   ```

2. **Setup frontend**:
   ```bash
   cd ../frontend
   npm install
   cp .env.local.example .env.local
   ```

3. **Run the applications**:
   ```bash
   # Backend (Terminal 1)
   cd backend
   php artisan serve

   # Frontend (Terminal 2)
   cd frontend
   npm run dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## Environment Setup

### Backend Environment Variables (.env)
```env
APP_NAME=CarRental
APP_ENV=local
APP_KEY=base64:your-app-key
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=car_rental
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password

JWT_SECRET=your-jwt-secret

STRIPE_KEY=your-stripe-publishable-key
STRIPE_SECRET=your-stripe-secret-key
```

### Frontend Environment Variables (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## Database Migration & Seeding

### Running Migrations
```bash
# Using Docker
docker-compose exec backend php artisan migrate

# Local
cd backend
php artisan migrate
```

### Seeding Database
```bash
# Using Docker
docker-compose exec backend php artisan db:seed

# Local
cd backend
php artisan db:seed
```

### Available Seeders
- **UserSeeder**: Creates admin and regular users
- **CarSeeder**: Populates car inventory with sample data
- **ReservationSeeder**: Creates sample reservations
- **PaymentSeeder**: Adds payment records

## Running the Application

### Development Mode
```bash
# Using Docker
docker-compose up

# Local
cd backend && php artisan serve
cd frontend && npm run dev
```

### Production Build
```bash
# Frontend
cd frontend
npm run build
npm start

# Backend
cd backend
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## API Documentation

Comprehensive API documentation is available at [`docs/api.md`](docs/api.md).

The API includes endpoints for:
- Authentication (register, login, logout)
- Car management
- Reservation system
- Payment processing
- Admin operations
- User profile management

### Base URL
```
http://localhost:8000/api
```

### Authentication
All protected endpoints require JWT authentication. Include the token in the `Authorization` header:
```
Authorization: Bearer {your-jwt-token}
```

## Testing Instructions

### Backend Tests
```bash
# Using Docker
docker-compose exec backend php artisan test

# Local
cd backend
php artisan test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Test Coverage
- **Unit Tests**: Model and controller logic
- **Feature Tests**: API endpoint integration
- **Coverage Goal**: 80%+ code coverage

## Deployment Guide

### Docker Deployment
1. **Build production images**:
   ```bash
   docker-compose -f docker-compose.prod.yml up --build
   ```

2. **Environment configuration**:
   - Set production environment variables
   - Configure database for production
   - Setup Stripe for live payments

3. **SSL Configuration**:
   - Use reverse proxy (nginx) for SSL termination
   - Configure HTTPS certificates

### Cloud Deployment Options
- **AWS**: ECS with Fargate, RDS PostgreSQL
- **DigitalOcean**: App Platform or Droplets
- **Heroku**: Container deployment

### CI/CD Pipeline
GitHub Actions workflow includes:
- Automated testing
- Code quality checks
- Docker image building
- Deployment to staging/production

## Contributing Guidelines

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Make your changes** and ensure tests pass
4. **Commit your changes**: `git commit -am 'Add new feature'`
5. **Push to the branch**: `git push origin feature/your-feature`
6. **Submit a pull request**

### Code Standards
- Follow PSR-12 for PHP code
- Use ESLint and Prettier for JavaScript/TypeScript
- Write comprehensive tests for new features
- Update documentation for API changes

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Future Improvements

- **Real-time Notifications**: WebSocket integration for live updates
- **Location Tracking**: Google Maps API for car location visualization
- **Loyalty Program**: Rewards system for frequent customers
- **Mobile App**: React Native companion application
- **Advanced Analytics**: Detailed reporting and business intelligence
- **Multi-language Support**: i18n implementation
- **API Versioning**: Backward compatibility for API evolution
- **Microservices Migration**: Improved scalability architecture
- **Caching Layer**: Redis implementation for performance optimization
- **AI Recommendations**: Machine learning for personalized car suggestions
