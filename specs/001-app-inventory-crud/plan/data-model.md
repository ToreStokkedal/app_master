# Data Model — Application Inventory

## Entities

### Application

Represents a software application in the company's inventory.

**Table**: `applications`

**Attributes**:

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| application_id | UUID | PRIMARY KEY | System-generated unique identifier |
| name | VARCHAR(255) | NOT NULL | Application name |
| description | TEXT | NULL | Detailed description of application |
| vendor | VARCHAR(255) | NOT NULL | Software vendor/provider name |
| owner | VARCHAR(255) | NOT NULL | Department or person responsible |
| number_of_active_users | INT | DEFAULT 0 | Current active user count |
| number_of_allowed_users | INT | NULL | License limit (nullable = unlimited) |
| yearly_cost | DECIMAL(10,2) | NULL, CHECK >= 0 | Annual cost in currency units |
| status | ENUM | NOT NULL, DEFAULT 'Active' | Application lifecycle status |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Record creation time |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP ON UPDATE | Last modification time |
| deleted_at | TIMESTAMP | NULL | Soft-delete timestamp |

**Status Enum Values**:
- `Active`: Application is currently in use
- `Inactive`: Application temporarily not in use but may return
- `Deprecated`: Application marked for retirement
- `Under Review`: Application being evaluated
- `Deleted`: Soft-deleted application (excluded from default queries)

**Validation Rules**:

1. **name**: Required, non-empty, max 255 characters
2. **vendor**: Required, non-empty, max 255 characters  
3. **owner**: Required, non-empty, max 255 characters
4. **number_of_active_users**: Optional, default 0, must be >= 0
5. **number_of_allowed_users**: Optional (null = no limit), if present must be >= 0
6. **yearly_cost**: Optional, must be >= 0, exactly 2 decimal places
7. **status**: Required, must be one of enum values, default 'Active'
8. **deletedAt**: Set automatically when status changes to 'Deleted'; must be null for non-Deleted statuses

**State Transitions**:

Valid status transitions (enforced in business logic):

```
Active → Inactive, Deprecated, Under Review, Deleted
Inactive → Active, Deprecated, Deleted
Deprecated → Deleted
Under Review → Active, Inactive, Deprecated, Deleted
Deleted → (terminal state, no transitions out in this PoC)
```

**Indexes**:

```sql
-- Primary key (automatic)
PRIMARY KEY (application_id)

-- Search performance
INDEX idx_name (name)
INDEX idx_vendor (vendor)
INDEX idx_status (status)

-- Composite index for common filtered queries
INDEX idx_status_name (status, name)
```

**Business Rules**:

1. **Duplicate Names**: Allowed (no unique constraint on name); UI may warn user if similar name exists
2. **Soft Delete**: When status changes to 'Deleted', set deletedAt to current timestamp
3. **Default Queries**: WHERE status != 'Deleted' (exclude soft-deleted records unless explicitly included)
4. **Currency Display**: yearlyCost displayed with currency symbol (e.g., $1234.56); symbol determined by frontend locale or config

## Relationships

**None** for this PoC. Future extensions might include:
- Many-to-one: Application → Vendor (separate Vendor entity)
- Many-to-many: Application ↔ Users (application assignments)
- One-to-many: Application → Licenses (license keys/seats)

## Sample Data Structure

Example application record (JSON representation):

```json
{
  "applicationId": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Salesforce CRM",
  "description": "Customer relationship management platform for sales and marketing teams",
  "vendor": "Salesforce",
  "owner": "Sales Department",
  "numberOfActiveUsers": 45,
  "numberOfAllowedUsers": 50,
  "yearlyCost": 12000.00,
  "status": "Active",
  "createdAt": "2025-01-15T10:30:00Z",
  "updatedAt": "2025-10-20T14:22:00Z",
  "deletedAt": null
}
```

## DDL (MariaDB)

```sql
CREATE TABLE applications (
    application_id CHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    vendor VARCHAR(255) NOT NULL,
    owner VARCHAR(255) NOT NULL,
    number_of_active_users INT DEFAULT 0 CHECK (number_of_active_users >= 0),
    number_of_allowed_users INT CHECK (number_of_allowed_users IS NULL OR number_of_allowed_users >= 0),
    yearly_cost DECIMAL(10,2) CHECK (yearly_cost IS NULL OR yearly_cost >= 0),
    status ENUM('Active', 'Inactive', 'Deprecated', 'Under Review', 'Deleted') NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    INDEX idx_name (name),
    INDEX idx_vendor (vendor),
    INDEX idx_status (status),
    INDEX idx_status_name (status, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## Migration Strategy

Manual SQL scripts stored in `backend/src/main/resources/db/`:

- `V1__create_applications_table.sql`: Initial schema creation (DDL above)
- `seed_data.sql`: Insert 20-30 sample applications (separate file, executed manually after schema creation)

**Execution**:
1. Developer runs V1 script against local MariaDB instance
2. Developer runs seed_data.sql to populate test data
3. Application connects using Spring Boot datasource configuration

**Rollback**: Manual DROP TABLE or version control of DB state (acceptable for PoC).
