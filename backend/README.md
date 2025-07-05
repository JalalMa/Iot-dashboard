# IoT Device Management Backend

A NestJS-based backend service for managing IoT devices, collecting time-series data, and providing real-time device monitoring capabilities.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
  - [Prerequisites](#prerequisites)
  - [Local Development](#local-development)
  - [Docker Setup](#docker-setup)
  - [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
  - [Device Management](#device-management)
  - [Time Series Data](#time-series-data)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Design Decisions](#design-decisions)
- [Challenges and Solutions](#challenges-and-solutions)

## Features

- 🔌 Complete IoT device management (CRUD operations)
- 📊 Time-series data collection and analysis
- 🔄 Real-time device status monitoring
- 🔐 Device type and status validation
- 📈 Data aggregation and statistics
- 🗄️ PostgreSQL with Prisma ORM
- 🚀 REST API with Swagger documentation

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **API Documentation**: Swagger/OpenAPI
- **Testing**: Jest
- **Container**: Docker

## Setup Instructions

### Prerequisites

- Node.js (v18 or later)
- Docker and Docker Compose
- PostgreSQL (if running locally)
- yarn package manager

### Local Development

1. Download Project file:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   yarn install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your database credentials.

4. Generate Prisma client:

   ```bash
   npx prisma generate
   ```

5. Run database migrations:

   ```bash
   npx prisma migrate dev
   ```

6. Start the development server:
   ```bash
   yarn start:dev
   ```

### Docker Setup

1. Build and run using Docker Compose:

   ```bash
   docker-compose up --build
   ```

2. The backend service will be available at http://localhost:3000

### Database Setup

The project uses PostgreSQL with Prisma ORM. Initial migrations are included in the `/prisma/migrations` directory.

1. Database Schema:
   - Devices table: Stores device information
   - TimeSeriesData table: Stores device measurements
2. Running Migrations:

   ```bash
   # Development
   npx prisma migrate dev

   # Production
   npx prisma migrate deploy
   ```

3. Seeding Sample Data:
   ```bash
   npx prisma db seed
   ```

## API Documentation

### Device Management

1. Create a new device:

   ```bash
   curl -X POST http://localhost:3000/devices \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Temperature Sensor 1",
       "type": "sensor",
       "description": "Room temperature sensor",
       "location": "Room A"
     }'
   ```

2. Get all devices:

   ```bash
   curl http://localhost:3000/devices
   ```

3. Get device by ID:

   ```bash
   curl http://localhost:3000/devices/{deviceId}
   ```

4. Delete device:
   ```bash
   curl -X DELETE http://localhost:3000/devices/{deviceId}
   ```

### Time Series Data

1. Add device data:

   ```bash
   curl -X POST http://localhost:3000/devices/{deviceId}/data \
     -H "Content-Type: application/json" \
     -d '{
       "value": 25.5,
       "timestamp": "2024-03-20T10:00:00Z"
     }'
   ```

2. Get device data:
   ```bash
   curl http://localhost:3000/devices/{deviceId}/data?startDate=2024-03-01&endDate=2024-03-20
   ```

## Testing

Run the test suite:

```bash
# Unit tests
yarn test

# E2E tests
yarn test:e2e

# Test coverage
yarn test:cov
```

## Project Structure

```
backend/
├── src/
│   ├── devices/              # Device management module
│   │   ├── dto/             # Data transfer objects
│   │   ├── devices.controller.ts
│   │   ├── devices.service.ts
│   │   └── devices.module.ts
│   ├── prisma/              # Database configuration
│   │   └── prisma.service.ts
│   ├── types/               # TypeScript type definitions
│   ├── app.module.ts        # Main application module
│   └── main.ts             # Application entry point
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── migrations/         # Database migrations
├── test/                   # Test files
└── docker/                 # Docker configuration
```

## Design Decisions

1. **NestJS Framework**
   - Chose NestJS for its robust architecture and TypeScript support
   - Modular design allows for easy scaling and maintenance
   - Built-in dependency injection for better testing and modularity

2. **Database Design**
   - PostgreSQL for reliable time-series data storage
   - Prisma ORM for type-safe database operations
   - Separate tables for devices and time-series data with relations

3. **API Design**
   - RESTful endpoints following best practices
   - Comprehensive DTOs for request/response validation
   - Swagger documentation for better API understanding

## Challenges and Solutions

1. **Time Series Data Management**
   - Challenge: Efficient storage and retrieval of large amounts of time-series data
   - Solution: Implemented data aggregation and pagination
2. **Real-time Updates**
   - Challenge: Maintaining real-time device status
   - Solution: Implemented efficient polling with caching

3. **Data Validation**
   - Challenge: Ensuring data integrity across different device types
   - Solution: Implemented comprehensive DTOs and validation pipes

4. **Performance Optimization**
   - Challenge: Handling multiple concurrent device updates
   - Solution: Implemented database indexing and query optimization

# Backend API Documentation

## API Testing

### Using Swagger UI

The API documentation is available through Swagger UI when running the application:

1. Start the backend server:

   ```bash
   yarn start:dev
   ```

2. Access Swagger UI:

   ```
   Development: http://localhost:3000/api/doc#/

   ```

### API Endpoints

#### Devices

1. **List all devices**

   ```bash
   # Using curl
   curl -X GET http://localhost:3000/devices

   # Using Swagger
   GET /devices
   ```

2. **Create new device**

   ```bash
   # Using curl
   curl -X POST http://localhost:3000/devices \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Temperature Sensor 01",
       "type": "sensor",
       "description": "Main room temperature sensor",
       "location": "Room 101",
       "ipAddress": "192.168.1.100",
       "macAddress": "00:11:22:33:44:55",
       "firmware": "v1.0.0"
     }'

   # Using Swagger
   POST /devices
   Body:
   {
     "name": "Temperature Sensor 01",
     "type": "sensor",
     "description": "Main room temperature sensor",
     "location": "Room 101",
     "ipAddress": "192.168.1.100",
     "macAddress": "00:11:22:33:44:55",
     "firmware": "v1.0.0"
   }
   ```

3. **Delete device**

   ```bash
   # Using curl
   curl -X DELETE http://localhost:3000/devices/{deviceId}

   # Using Swagger
   DELETE /devices/{deviceId}
   ```

#### Time Series Data

1. **Add device data**

   ```bash
   # Using curl
   curl -X POST http://localhost:3000/devices/{deviceId}/data \
     -H "Content-Type: application/json" \
     -d '{
       "value": 25.5,
       "timestamp": "2024-03-20T10:00:00Z",
       "metadata": {
         "unit": "celsius",
         "accuracy": 0.1
       }
     }'

   # Using Swagger
   POST /devices/{deviceId}/data
   Body:
   {
     "value": 25.5,
     "timestamp": "2024-03-20T10:00:00Z",
     "metadata": {
       "unit": "celsius",
       "accuracy": 0.1
     }
   }
   ```

2. **Get device data**

   ```bash
   # Using curl
   curl -X GET "http://localhost:3000/devices/{deviceId}/data?startDate=2024-03-01T00:00:00Z&endDate=2024-03-20T23:59:59Z"

   # Using Swagger
   GET /devices/{deviceId}/data
   Query Parameters:
   - startDate: 2024-03-01T00:00:00Z
   - endDate: 2024-03-20T23:59:59Z
   ```

### Response Examples

1. **Device Object**

   ```json
   {
     "id": "uuid-string",
     "name": "Temperature Sensor 01",
     "type": "sensor",
     "status": "connected",
     "description": "Main room temperature sensor",
     "location": "Room 101",
     "ipAddress": "192.168.1.100",
     "macAddress": "00:11:22:33:44:55",
     "firmware": "v1.0.0",
     "lastPing": "2024-03-20T10:00:00Z",
     "batteryLevel": 85,
     "createdAt": "2024-03-01T00:00:00Z",
     "updatedAt": "2024-03-20T10:00:00Z"
   }
   ```

2. **Time Series Data Object**
   ```json
   {
     "id": "uuid-string",
     "deviceId": "device-uuid-string",
     "value": 25.5,
     "timestamp": "2024-03-20T10:00:00Z",
     "metadata": {
       "unit": "celsius",
       "accuracy": 0.1
     }
   }
   ```

### Error Responses

The API returns standard HTTP status codes:

- `200`: Success
- `201`: Created
- `204`: No Content (successful deletion)
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

Error response format:

```json
{
  "statusCode": 400,
  "message": "Error message here",
  "error": "Bad Request"
}
```

### Testing with Postman

1. Import the Swagger documentation:
   - Open Postman
   - Click "Import" > "Link"
   - Enter URL: `http://localhost:3000/api-json`
   - All API endpoints will be imported automatically

2. Create an environment:
   - Add variable `baseUrl`: `http://localhost:3000`
   - For production: `https://api.yourdomain.com`

3. Use the imported collection to test all endpoints

### Swagger UI Features

The Swagger UI provides:

- Interactive API documentation
- Request/response examples
- Schema models
- Try-it-out functionality
- Authentication support
- Download OpenAPI specification

To enable Swagger in production, make sure `ENABLE_SWAGGER=true` is set in your environment variables.

# Summary

## Methodology & Design Decisions

### Architecture Decisions

1. **NestJS Framework**
   - Chose NestJS for its robust architecture and TypeScript support
   - Modular design pattern allows for easy scaling and maintenance
   - Built-in dependency injection simplifies testing and component isolation

2. **Database Design**
   - Selected PostgreSQL for its reliability and time-series data capabilities
   - Used Prisma as ORM for type safety and efficient database operations
   - Implemented soft deletion for data integrity
   - Added database indexing for optimized query performance

3. **API Design**
   - RESTful architecture following best practices
   - Comprehensive DTOs for request/response validation
   - Swagger documentation for better API discoverability
   - Implemented CORS security with configurable origins

4. **Code Organization**
   - Feature-based module structure (devices, time-series data)
   - Separation of concerns between controllers, services, and DTOs
   - Centralized error handling and response formatting
   - Environment-based configuration management

### Development Practices

1. **Code Quality**
   - Strict TypeScript configuration
   - ESLint and Prettier for consistent code style
   - Comprehensive unit and e2e tests
   - Swagger documentation as living API documentation

2. **DevOps**
   - Docker containerization for consistent environments
   - Health check endpoints for monitoring
   - Structured logging for better debugging
   - Database migration management with Prisma

## Challenges Faced & Solutions

1. **Time Series Data Management**
   - **Challenge**: Efficient storage and retrieval of large volumes of time-series data
   - **Solution**:
     - Implemented data partitioning by time ranges
     - Added database indexes on timestamp and deviceId
     - Implemented query optimization for date range queries

2. **Real-time Device Status**
   - **Challenge**: Maintaining accurate device connection status
   - **Solution**:
     - Implemented heartbeat mechanism
     - Added automatic status updates based on last ping
     - Created background job for status cleanup

3. **Data Validation**
   - **Challenge**: Complex data validation requirements for different device types
   - **Solution**:
     - Implemented custom validation pipes
     - Created comprehensive DTOs with class-validator
     - Added metadata support for flexible device data

4. **Performance Optimization**
   - **Challenge**: API response times with large datasets
   - **Solution**:
     - Implemented query pagination
     - Added response caching where appropriate
     - Optimized database queries with proper indexing

5. **Testing Complexity**
   - **Challenge**: Testing time-dependent features
   - **Solution**:
     - Created custom test utilities for time manipulation
     - Implemented comprehensive test factories
     - Added integration tests for critical paths

## Future Improvements

1. **Scalability**
   - Implement message queuing for device data ingestion
   - Add support for horizontal scaling
   - Implement data archiving strategy

2. **Security**
   - Add JWT authentication
   - Implement role-based access control
   - Add rate limiting for API endpoints

3. **Monitoring**
   - Add detailed metrics collection
   - Implement advanced logging
   - Add performance monitoring

4. **Features**
   - Add batch operations for device management
   - Implement device firmware updates
   - Add support for device groups and hierarchies
