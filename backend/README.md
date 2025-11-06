# Application Inventory - Backend

Spring Boot REST API for managing an application inventory system.

## Overview

This backend service provides RESTful APIs for searching, listing, creating, updating, and deleting application records. It uses Spring Boot 3.x with Spring Data JPA for data persistence in MariaDB.

## Technology Stack

- **Java**: 17+
- **Framework**: Spring Boot 3.2.0
- **Build Tool**: Maven 3.9+
- **Database**: MariaDB 10.11+
- **ORM**: Spring Data JPA (Hibernate 6.3)
- **Validation**: Bean Validation (Hibernate Validator)
- **API Documentation**: OpenAPI 3.0 (see `/contracts/openapi.yaml`)

## Architecture

### Layered Architecture

```
┌─────────────────────────────────────┐
│  REST Controllers                    │  ← HTTP endpoints
├─────────────────────────────────────┤
│  Service Layer                       │  ← Business logic
├─────────────────────────────────────┤
│  Repository Layer                    │  ← Data access
├─────────────────────────────────────┤
│  JPA Entities                        │  ← Domain models
└─────────────────────────────────────┘
```

### Project Structure

```
src/main/java/com/appmaster/
├── controller/          # REST API endpoints
│   └── ApplicationController.java
├── service/            # Business logic
│   └── ApplicationService.java
├── repository/         # Data access layer
│   └── ApplicationRepository.java
├── model/              # JPA entities
│   ├── Application.java
│   └── ApplicationStatus.java
├── dto/                # Data Transfer Objects
│   ├── ApplicationDTO.java
│   ├── ApplicationCreateRequest.java
│   ├── ApplicationUpdateRequest.java
│   └── ErrorResponse.java
├── mapper/             # Entity-DTO conversions
│   └── ApplicationMapper.java
├── exception/          # Error handling
│   └── GlobalExceptionHandler.java
└── config/             # Configuration
    └── CorsConfig.java

src/main/resources/
├── application.properties              # Default configuration
├── application-local.properties        # Local development overrides
└── db/
    ├── V1__create_applications_table.sql    # Database schema
    └── seed_data.sql                        # Sample data (25 records)
```

## Prerequisites

- **Java 17+**: [Download](https://adoptium.net/)
- **Maven 3.9+**: [Download](https://maven.apache.org/download.cgi)
- **MariaDB 10.11+**: Running via Docker/Podman (see quickstart guide)

## Quick Start

### 1. Database Setup

Start MariaDB container:

```bash
podman run -d \
  --name mariadb-employeemaster \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=employeemaster \
  mariadb:10.11
```

Execute database schema and seed data:

```bash
# From project root
podman exec -i mariadb-employeemaster mysql -uroot -proot employeemaster < backend/src/main/resources/db/V1__create_applications_table.sql
podman exec -i mariadb-employeemaster mysql -uroot -proot employeemaster < backend/src/main/resources/db/seed_data.sql
```

### 2. Build & Run

```bash
cd backend

# Compile
mvn clean compile

# Run with local profile
mvn spring-boot:run -Dspring-boot.run.profiles=local

# Or build and run JAR
mvn clean package
java -jar target/backend-1.0-SNAPSHOT.jar --spring.profiles.active=local
```

The API will be available at `http://localhost:8080`

### 3. Verify

Test the API:

```bash
# Get all applications
curl http://localhost:8080/api/v1/applications

# Search by name
curl 'http://localhost:8080/api/v1/applications?search=Office'

# Get single application
curl http://localhost:8080/api/v1/applications/1
```

## Configuration

### Environment Profiles

- **default**: Base configuration
- **local**: Local development (see `application-local.properties`)

### Database Configuration

Edit `src/main/resources/application-local.properties`:

```properties
# Database connection
spring.datasource.url=jdbc:mariadb://localhost:3306/employeemaster
spring.datasource.username=root
spring.datasource.password=root

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
```

### CORS Configuration

Configured in `CorsConfig.java` for local development:
- Allowed origins: `http://localhost:*`
- Allowed methods: GET, POST, PUT, DELETE, OPTIONS
- Allowed headers: All
- Credentials: Enabled
- Max age: 3600 seconds

## API Endpoints

Base URL: `http://localhost:8080/api/v1`

### Applications

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | `/applications` | List/search applications with pagination | 200 OK |
| GET | `/applications/{id}` | Get application by ID | 200 OK / 404 Not Found |
| POST | `/applications` | Create new application | 201 Created |
| PUT | `/applications/{id}` | Update existing application | 200 OK / 404 Not Found |
| DELETE | `/applications/{id}` | Soft-delete application | 204 No Content |

### Query Parameters

#### GET /applications

- `search` (optional): Search term for name or vendor (case-insensitive)
- `status` (optional): Filter by status (Active, Inactive, Deprecated, Under Review)
- `page` (optional): Page number (0-indexed, default: 0)
- `size` (optional): Page size (1-100, default: 20)

**Example**:
```bash
curl 'http://localhost:8080/api/v1/applications?search=Office&status=Active&page=0&size=10'
```

### Request/Response Examples

#### Create Application

**Request**:
```bash
curl -X POST http://localhost:8080/api/v1/applications \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Application",
    "vendor": "Vendor Name",
    "owner": "Owner Name",
    "numberOfActiveUsers": 100,
    "numberOfAllowedUsers": 200,
    "yearlyCost": 12345.99,
    "status": "Active"
  }'
```

**Response** (201 Created):
```json
{
  "applicationId": 26,
  "name": "New Application",
  "vendor": "Vendor Name",
  "owner": "Owner Name",
  "numberOfActiveUsers": 100,
  "numberOfAllowedUsers": 200,
  "yearlyCost": 12345.99,
  "status": "Active",
  "createdAt": "2025-11-06T10:30:00Z",
  "updatedAt": "2025-11-06T10:30:00Z",
  "deletedAt": null
}
```

#### Update Application

**Request**:
```bash
curl -X PUT http://localhost:8080/api/v1/applications/26 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Application",
    "vendor": "Vendor Name",
    "owner": "Owner Name",
    "numberOfActiveUsers": 150,
    "numberOfAllowedUsers": 200,
    "yearlyCost": 15000.00,
    "status": "Active"
  }'
```

**Response** (200 OK): Returns updated ApplicationDTO

#### Soft Delete

**Request**:
```bash
curl -X DELETE http://localhost:8080/api/v1/applications/26
```

**Response** (204 No Content): No body

**Effect**: Sets `status` to "Deleted" and `deletedAt` timestamp. Application excluded from default queries.

### Validation Rules

#### Required Fields
- `name`: 1-100 characters
- `vendor`: 1-100 characters
- `owner`: 1-100 characters

#### Optional Fields
- `numberOfActiveUsers`: Non-negative integer (default: 0)
- `numberOfAllowedUsers`: Non-negative integer (default: 0)
- `yearlyCost`: Non-negative decimal with exactly 2 decimal places (default: 0.00)
- `status`: Enum (Active, Inactive, Deprecated, Under Review) - default: Active

#### Validation Error Response

**Status**: 400 Bad Request

```json
{
  "timestamp": "2025-11-06T10:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/v1/applications"
}
```

## Data Model

### Application Entity

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| applicationId | Long | Primary Key, Auto-increment | Unique identifier |
| name | String(100) | NOT NULL | Application name |
| vendor | String(100) | NOT NULL | Vendor name |
| owner | String(100) | NOT NULL | Owner/sponsor |
| numberOfActiveUsers | Integer | ≥ 0 | Current active users |
| numberOfAllowedUsers | Integer | ≥ 0 | License capacity |
| yearlyCost | Decimal(12,2) | ≥ 0.00 | Annual cost (USD) |
| status | ENUM | NOT NULL | Active, Inactive, Deprecated, Under Review, Deleted |
| createdAt | TIMESTAMP | NOT NULL, UTC | Creation timestamp |
| updatedAt | TIMESTAMP | NOT NULL, UTC | Last update timestamp |
| deletedAt | TIMESTAMP | NULL, UTC | Soft-delete timestamp |

### Status Lifecycle

```
Active ──────────────────────┐
  │                           │
  ↓                           │
Under Review ────────────────┤
  │                           ↓
  ↓                        Deleted
Inactive ────────────────────┤
  │                           ↑
  ↓                           │
Deprecated ──────────────────┘
```

**Soft Delete**: When deleted, `status` changes to "Deleted" and `deletedAt` is set. Record remains in database but excluded from default queries.

## Testing

### Run Tests

```bash
# Run all tests
mvn test

# Run with coverage
mvn test jacoco:report

# Run specific test class
mvn test -Dtest=ApplicationServiceTest

# Run integration tests only
mvn verify -P integration-tests
```

### Manual Testing

A shell script is provided for testing CRUD operations:

```bash
# From project root
./test-crud-api.sh
```

## Error Handling

The API uses standard HTTP status codes:

- **200 OK**: Successful GET/PUT
- **201 Created**: Successful POST (with Location header)
- **204 No Content**: Successful DELETE
- **400 Bad Request**: Validation error
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

All errors return JSON:

```json
{
  "timestamp": "2025-11-06T10:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Application not found with id: 999",
  "path": "/api/v1/applications/999"
}
```

## Development Guidelines

### Code Style

- Follow [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- Use meaningful variable names
- Keep methods focused and small (<20 lines)
- Document public APIs with JavaDoc

### Best Practices

1. **Validation**: Use Bean Validation annotations in DTOs
2. **Error Handling**: Let `GlobalExceptionHandler` catch exceptions
3. **Transactions**: Service methods are transactional by default
4. **Timestamps**: Always use UTC in database, convert to local timezone in frontend
5. **Soft Delete**: Never hard-delete records, use status-based soft delete

### Adding New Endpoints

1. Create/update DTOs in `dto/` package
2. Add service method in `ApplicationService`
3. Add controller endpoint in `ApplicationController`
4. Update OpenAPI contract in `/contracts/openapi.yaml`
5. Add tests for service and controller
6. Update this README

## Troubleshooting

### Cannot connect to database

```bash
# Check if MariaDB container is running
podman ps | grep mariadb

# Check logs
podman logs mariadb-employeemaster

# Test connection
mysql -h 127.0.0.1 -P 3306 -uroot -proot employeemaster
```

### Application fails to start

```bash
# Check if port 8080 is already in use
lsof -ti:8080

# Kill existing process
kill $(lsof -ti:8080)
```

### SQL errors

Enable SQL logging in `application-local.properties`:

```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

### Build errors

```bash
# Clean and rebuild
mvn clean install -U

# Skip tests if needed
mvn clean install -DskipTests
```

## Additional Resources

- **Feature Specification**: `/specs/001-app-inventory-crud/spec.md`
- **API Contract**: `/contracts/openapi.yaml`
- **Quickstart Guide**: `/specs/001-app-inventory-crud/plan/quickstart.md`
- **Data Model**: `/specs/001-app-inventory-crud/plan/data-model.md`
- **Frontend README**: `/frontend/README.md`

## Support

For questions or issues, refer to:
- Project specification: `/specs/001-app-inventory-crud/`
- OpenAPI documentation: `/contracts/openapi.yaml`
- E2E test results: `/specs/001-app-inventory-crud/E2E_TEST_RESULTS.md`
