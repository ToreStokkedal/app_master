# OpenAPI Contract - Application Inventory API

This directory contains the OpenAPI 3.0 specification for the Application Inventory REST API.

## Overview

The OpenAPI contract defines the REST API interface between the frontend and backend services. It serves as:

- **Single Source of Truth**: Authoritative API definition
- **Documentation**: Human-readable API reference
- **Code Generation**: Input for client/server code generators
- **Validation**: Schema validation for requests/responses
- **Testing**: Test case generation and validation

## Files

- `openapi.yaml`: Complete OpenAPI 3.0 specification

## Quick Reference

### Base URL

```
http://localhost:8080/api/v1
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/applications` | List/search applications |
| GET | `/applications/{id}` | Get single application |
| POST | `/applications` | Create new application |
| PUT | `/applications/{id}` | Update application |
| DELETE | `/applications/{id}` | Soft-delete application |

## Viewing the Contract

### Option 1: Swagger Editor (Online)

1. Go to https://editor.swagger.io/
2. File → Import file
3. Select `openapi.yaml`

### Option 2: Swagger UI (Local)

Using Docker:

```bash
docker run -p 8081:8080 \
  -e SWAGGER_JSON=/api/openapi.yaml \
  -v $(pwd)/contracts:/api \
  swaggerapi/swagger-ui
```

Then visit: http://localhost:8081

### Option 3: VS Code Extension

Install [OpenAPI (Swagger) Editor](https://marketplace.visualstudio.com/items?itemName=42Crunch.vscode-openapi):

```bash
code --install-extension 42Crunch.vscode-openapi
```

Then open `openapi.yaml` and click "Preview" button.

## API Details

### Authentication

**None** - This is a PoC/demo application with no authentication required.

### Content Type

All requests and responses use `application/json`.

### Timestamps

All timestamps are in **ISO 8601 UTC format**:

```
2025-11-06T10:30:00Z
```

Frontend is responsible for converting to local timezone for display.

## Schemas

### Application

Full application object with all fields.

**Required Fields**:
- `name` (string, 1-100 chars)
- `vendor` (string, 1-100 chars)
- `owner` (string, 1-100 chars)

**Optional Fields**:
- `numberOfActiveUsers` (integer, ≥ 0, default: 0)
- `numberOfAllowedUsers` (integer, ≥ 0, default: 0)
- `yearlyCost` (number, ≥ 0.00, 2 decimals, default: 0.00)
- `status` (enum: Active, Inactive, Deprecated, Under Review, Deleted)

**Read-Only Fields** (set by server):
- `applicationId` (integer)
- `createdAt` (string, ISO 8601 UTC)
- `updatedAt` (string, ISO 8601 UTC)
- `deletedAt` (string, ISO 8601 UTC, nullable)

**Example**:

```json
{
  "applicationId": 1,
  "name": "Microsoft Office 365",
  "vendor": "Microsoft",
  "owner": "IT Department",
  "numberOfActiveUsers": 150,
  "numberOfAllowedUsers": 200,
  "yearlyCost": 12000.00,
  "status": "Active",
  "createdAt": "2025-01-15T08:30:00Z",
  "updatedAt": "2025-11-01T14:22:00Z",
  "deletedAt": null
}
```

### ApplicationCreateRequest

Request body for creating new application.

**Required Fields**:
- `name` (string, 1-100 chars)
- `vendor` (string, 1-100 chars)
- `owner` (string, 1-100 chars)

**Optional Fields**:
- `numberOfActiveUsers` (integer, ≥ 0)
- `numberOfAllowedUsers` (integer, ≥ 0)
- `yearlyCost` (number, ≥ 0.00, 2 decimals)
- `status` (enum, defaults to "Active")

**Example**:

```json
{
  "name": "Slack Enterprise",
  "vendor": "Slack Technologies",
  "owner": "Communications Team",
  "numberOfActiveUsers": 250,
  "numberOfAllowedUsers": 300,
  "yearlyCost": 15000.00,
  "status": "Active"
}
```

### ApplicationUpdateRequest

Request body for updating existing application. Same structure as `ApplicationCreateRequest`.

### ErrorResponse

Standard error response format.

**Fields**:
- `timestamp` (string, ISO 8601 UTC)
- `status` (integer, HTTP status code)
- `error` (string, HTTP status text)
- `message` (string, detailed error message)
- `path` (string, request path)

**Example**:

```json
{
  "timestamp": "2025-11-06T10:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Application not found with id: 999",
  "path": "/api/v1/applications/999"
}
```

### ApplicationPage

Paginated response for list endpoint.

**Fields**:
- `content` (array of Application objects)
- `totalElements` (integer, total across all pages)
- `totalPages` (integer, total number of pages)
- `size` (integer, items per page)
- `number` (integer, current page number, 0-indexed)
- `first` (boolean, is first page)
- `last` (boolean, is last page)
- `empty` (boolean, is content empty)

**Example**:

```json
{
  "content": [
    { "applicationId": 1, "name": "App 1", ... },
    { "applicationId": 2, "name": "App 2", ... }
  ],
  "totalElements": 25,
  "totalPages": 2,
  "size": 20,
  "number": 0,
  "first": true,
  "last": false,
  "empty": false
}
```

## Endpoints

### GET /applications

List and search applications with pagination.

**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| search | string | No | Search term for name or vendor (case-insensitive) |
| status | string | No | Filter by status (Active, Inactive, Deprecated, Under Review) |
| page | integer | No | Page number (0-indexed, default: 0) |
| size | integer | No | Items per page (1-100, default: 20) |

**Response**: `200 OK` with `ApplicationPage`

**Example**:

```bash
curl 'http://localhost:8080/api/v1/applications?search=Office&status=Active&page=0&size=10'
```

**Notes**:
- Deleted applications are excluded by default
- Search is case-insensitive partial match on name or vendor
- Results sorted alphabetically by name

### GET /applications/{id}

Get single application by ID.

**Path Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Application ID |

**Response**:
- `200 OK` with `Application`
- `404 Not Found` with `ErrorResponse`

**Example**:

```bash
curl http://localhost:8080/api/v1/applications/1
```

### POST /applications

Create new application.

**Request Body**: `ApplicationCreateRequest` (required)

**Response**:
- `201 Created` with `Application` and `Location` header
- `400 Bad Request` with `ErrorResponse` (validation error)

**Example**:

```bash
curl -X POST http://localhost:8080/api/v1/applications \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Slack Enterprise",
    "vendor": "Slack Technologies",
    "owner": "Communications Team",
    "numberOfActiveUsers": 250,
    "numberOfAllowedUsers": 300,
    "yearlyCost": 15000.00,
    "status": "Active"
  }'
```

**Response Headers**:

```
HTTP/1.1 201 Created
Location: /api/v1/applications/26
Content-Type: application/json
```

**Notes**:
- `status` defaults to "Active" if not provided
- `createdAt` and `updatedAt` set automatically
- `applicationId` generated automatically

### PUT /applications/{id}

Update existing application.

**Path Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Application ID |

**Request Body**: `ApplicationUpdateRequest` (required)

**Response**:
- `200 OK` with updated `Application`
- `400 Bad Request` with `ErrorResponse` (validation error)
- `404 Not Found` with `ErrorResponse` (application not found)

**Example**:

```bash
curl -X PUT http://localhost:8080/api/v1/applications/26 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Slack Enterprise (Updated)",
    "vendor": "Slack Technologies",
    "owner": "Communications Team",
    "numberOfActiveUsers": 280,
    "numberOfAllowedUsers": 300,
    "yearlyCost": 16000.00,
    "status": "Active"
  }'
```

**Notes**:
- `updatedAt` updated automatically
- All fields required in request body (partial updates not supported)

### DELETE /applications/{id}

Soft-delete application.

**Path Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Application ID |

**Response**:
- `204 No Content` (success, no body)
- `404 Not Found` with `ErrorResponse` (application not found)

**Example**:

```bash
curl -X DELETE http://localhost:8080/api/v1/applications/26
```

**Notes**:
- Soft delete: `status` set to "Deleted", `deletedAt` timestamp set
- Record remains in database but excluded from default queries
- Can be restored by updating status back to Active/Inactive/etc.

## Validation Rules

### Field Constraints

| Field | Constraint | Error Message |
|-------|-----------|---------------|
| name | Required, 1-100 chars | "Name is required" / "Name must be 1-100 characters" |
| vendor | Required, 1-100 chars | "Vendor is required" / "Vendor must be 1-100 characters" |
| owner | Required, 1-100 chars | "Owner is required" / "Owner must be 1-100 characters" |
| numberOfActiveUsers | ≥ 0 | "Number of active users must be non-negative" |
| numberOfAllowedUsers | ≥ 0 | "Number of allowed users must be non-negative" |
| yearlyCost | ≥ 0.00, 2 decimals | "Yearly cost must be non-negative with 2 decimal places" |
| status | Valid enum value | "Status must be one of: Active, Inactive, Deprecated, Under Review, Deleted" |

### Validation Error Response

Status: `400 Bad Request`

```json
{
  "timestamp": "2025-11-06T10:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed: Name is required; Yearly cost must be non-negative",
  "path": "/api/v1/applications"
}
```

## Status Codes

| Code | Description | Usage |
|------|-------------|-------|
| 200 | OK | Successful GET/PUT |
| 201 | Created | Successful POST (with Location header) |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Unexpected server error |

## Testing the API

### Using cURL

See examples above for each endpoint.

### Using Shell Script

A test script is provided at the repository root:

```bash
# From project root
./test-crud-api.sh
```

This script runs 10 test scenarios covering all CRUD operations.

### Using Postman

1. Import `openapi.yaml` into Postman
2. Postman will auto-generate a collection with all endpoints
3. Set base URL to `http://localhost:8080/api/v1`
4. Execute requests

### Using HTTPie

```bash
# List applications
http GET localhost:8080/api/v1/applications

# Create application
http POST localhost:8080/api/v1/applications \
  name="New App" vendor="Vendor" owner="Owner"

# Update application
http PUT localhost:8080/api/v1/applications/1 \
  name="Updated App" vendor="Vendor" owner="Owner"

# Delete application
http DELETE localhost:8080/api/v1/applications/1
```

## Code Generation

### Generate TypeScript Client

Using `openapi-generator-cli`:

```bash
# Install
npm install -g @openapitools/openapi-generator-cli

# Generate TypeScript Axios client
openapi-generator-cli generate \
  -i contracts/openapi.yaml \
  -g typescript-axios \
  -o frontend/src/generated
```

### Generate Java Spring Server

```bash
openapi-generator-cli generate \
  -i contracts/openapi.yaml \
  -g spring \
  -o backend/src/main/generated
```

## Contract Validation

### Validate OpenAPI Spec

Using Spectral:

```bash
# Install
npm install -g @stoplight/spectral-cli

# Validate
spectral lint contracts/openapi.yaml
```

### Validate Requests/Responses

The backend automatically validates:
- Request bodies against schemas (using Bean Validation)
- Response bodies (via Jackson serialization)

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2025-11-05 | Initial release - full CRUD API |

## Additional Resources

- **Feature Specification**: `/specs/001-app-inventory-crud/spec.md`
- **Backend README**: `/backend/README.md`
- **Frontend README**: `/frontend/README.md`
- **API Implementation**: `/backend/src/main/java/com/appmaster/controller/ApplicationController.java`
- **OpenAPI 3.0 Spec**: https://swagger.io/specification/

## Support

For questions about the API contract:
1. Refer to this README
2. Check the OpenAPI specification (`openapi.yaml`)
3. Review backend implementation (`ApplicationController.java`)
4. Check E2E test results: `/specs/001-app-inventory-crud/E2E_TEST_RESULTS.md`
