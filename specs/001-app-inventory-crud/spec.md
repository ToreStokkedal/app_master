# Feature Specification: Application Inventory

**Feature Branch**: `feature/app-inventory-crud`  
**Created**: 2025-11-03  
**Status**: Draft  
**Input**: User description: "The applist will contain the basics to search and list applications. The search should be on application name, vendor, number of registered users and status. It will also need CRUD functions for the entity. An application consists of at least a name, description, owner, number of active users, number of allowed users, yearly cost, vendor."

## Clarifications

### Session 2025-11-03

- Q: The `yearlyCost` field is defined as "decimal (optional, currency amount)" but lacks precision specification. How should currency values be stored and displayed? → A: Store as decimal with 2 decimal places; display with currency symbol (e.g., $123.45)
- Q: The delete operation is specified as "hard delete" but the acceptance scenario mentions "confirm the deletion." What level of delete confirmation is required? → A: Mark for deletion without purge function for now
- Q: For the initial development environment, how much seed data should be included to adequately test search, pagination, and list functionality? → A: Moderate: 20-30 applications with varied attributes (tests pagination, search)

### Session 2025-11-05

- Q: How should timestamps (createdAt, updatedAt, deletedAt) be stored and displayed to handle timezone considerations? → A: Store all timestamps in UTC; display in browser's local timezone with clear format (e.g., "Nov 3, 2025, 2:30 PM")
- Q: Which columns should be sortable in the application list view, and what should the default sort order be? → A: Name only sortable; vendor and status fixed order
- Q: What pagination mechanism should be used for the application list, and what should the default page size be? → A: Client-side pagination with page size selector (10, 25, 50 per page); show page numbers and next/prev buttons

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Search & List Applications (Priority: P1)

Users can search and browse the application inventory to find applications by name, vendor, number of registered users, or status.

**Why this priority**: Search and list is the most frequent operation and provides immediate value by making the application inventory visible and accessible.

**Independent Test**: Using the UI, search for an application by name or vendor, verify the list displays results, and open an application to view its details.

**Acceptance Scenarios**:

1. **Given** the user is on the Applications page with at least one application present, **When** they enter a search term (name or vendor) in the search box and submit, **Then** the list shows matching applications with name, vendor, status, and user count displayed.
2. **Given** the user views the application list, **When** they filter by status (e.g., "Active", "Inactive"), **Then** only applications with that status are shown.
3. **Given** the user sees the application list, **When** they click on an application row, **Then** a detail view opens showing all application attributes (name, description, owner, active users, allowed users, yearly cost, vendor, status).
4. **Given** multiple applications match the search, **When** the user navigates through paginated results using page numbers or next/prev buttons, **Then** the interface displays the selected page with the configured page size (default 25 items), and the user can change page size via a selector (10, 25, or 50 items per page).

---

### User Story 2 - Application Maintenance: Create / Read / Update / Delete (Priority: P2)

Users can maintain application records by creating new entries, updating existing information, and removing applications from the inventory.

**Why this priority**: CRUD operations enable full lifecycle management of the application inventory, essential for keeping data current and accurate.

**Independent Test**: Through the UI, create a new application, update a field (e.g., yearly cost), verify changes persist, and delete an application to confirm removal from the list.

**Acceptance Scenarios**:

1. **Given** the user is on the Create Application form, **When** they submit all required fields (name, vendor, owner), **Then** a new application record is created with status "Active" by default and appears in the list.
2. **Given** the user opens an existing application for editing, **When** they modify fields (e.g., number of active users, yearly cost) and save, **Then** the changes are persisted and visible in both list and detail views.
3. **Given** the user requests to delete an application, **When** they confirm the deletion, **Then** the application is marked as deleted and no longer appears in default search results (but remains in database).
4. **Given** the user attempts to create an application with missing required fields, **When** they submit the form, **Then** validation errors are displayed inline with guidance on required fields.

---

### Edge Cases

- What happens when a search query matches no applications? (Show empty state with suggestion to adjust search or create new application.)
- How to handle duplicate application names? (Allow duplicates but warn user if similar name exists; uniqueness not enforced for this PoC.)
- What if yearly cost or user counts are negative or invalid? (Client-side validation prevents submission; show inline error.)
- Very large result sets (100+ applications): (Client-side pagination with page size selector handles this; default 25 items per page with options for 10, 25, or 50 items.)
- Extremely long text in description or notes fields: (Truncate in list view with "..." and show full text in detail view.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Users MUST be able to search applications by name, vendor, number of registered users, or status and see a client-side paginated list of results. Pagination MUST include page numbers, next/prev navigation buttons, and a page size selector (10, 25, 50 items per page) with default page size of 25. By default, applications with status "Deleted" SHALL be excluded from search results.
- **FR-002**: Users MUST be able to view a detail page for any application showing all stored attributes.
- **FR-003**: Users MUST be able to create a new application record with required fields: name, vendor, owner, and optional fields: description, number of active users, number of allowed users, yearly cost, status.
- **FR-004**: Users MUST be able to update existing application attributes and save changes.
- **FR-005**: Users MUST be able to mark an application for deletion; marked applications SHALL be excluded from default search results but retained in the database (soft delete with status change; no purge functionality in this PoC).
- **FR-006**: The system MUST provide default status "Active" when creating a new application; users can change status to other values (e.g., "Inactive", "Deprecated").
- **FR-007**: The system MUST validate required fields (name, vendor, owner) and provide clear inline error messages for invalid or missing data. Currency values (yearlyCost) MUST be validated to ensure they are non-negative decimals with maximum 2 decimal places.
- **FR-008**: The system MUST return search results ordered alphabetically by name (ascending) by default. Users MUST be able to sort by name (ascending/descending) via a sortable column header with visual indicator. Vendor and status columns SHALL display in fixed order as returned by the backend.
- **FR-009**: All create, update, and delete actions MUST provide user feedback (success confirmations, error messages) with appropriate visual states.
- **FR-010**: The system MUST handle empty or invalid search queries gracefully with empty states and suggested actions.

### Key Entities

- **Application**: Represents a software application in the company inventory. Key attributes:
  - applicationId: UUID (primary key, system-generated)
  - name: string (required)
  - description: text (optional)
  - vendor: string (required)
  - owner: string (required, e.g., department or person name)
  - numberOfActiveUsers: integer (optional, default 0)
  - numberOfAllowedUsers: integer (optional, nullable)
  - yearlyCost: decimal(10,2) (optional, stored with 2 decimal places, displayed with currency symbol such as $123.45)
  - status: enum { Active, Inactive, Deprecated, Under Review, Deleted } (required, default "Active")
  - createdAt: timestamp (system-generated, stored in UTC, displayed in browser's local timezone with format "MMM D, YYYY, h:mm A")
  - updatedAt: timestamp (system-generated, stored in UTC, displayed in browser's local timezone with format "MMM D, YYYY, h:mm A")
  - deletedAt: timestamp (optional, set when status changed to Deleted, stored in UTC, displayed in browser's local timezone with format "MMM D, YYYY, h:mm A")

- **User (Actor)**: The person using the application inventory system to search and maintain records (no formal user table for PoC; could be identified by simple session or name input).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can find an application using search in under 1 minute for 95% of attempts; search results return within 2 seconds for typical queries (up to 100 records).
- **SC-002**: A user can create a new application and see it in the list within 30 seconds from opening the create form for 90% of attempts.
- **SC-003**: CRUD operations (create, update, delete) succeed without errors for 99% of valid inputs in functional testing.
- **SC-004**: Task completion: 85% of users can complete a search and open application details on their first attempt without assistance.
- **SC-005**: Data quality: Required field validation prevents incomplete records in 100% of submission attempts.
- **SC-006**: User satisfaction: 80% of test users rate the interface as "intuitive" or "very intuitive" in usability testing.

## Assumptions

- Single-user or minimal concurrency (no complex locking or conflict resolution needed for PoC).
- No authentication/authorization system required; access is open or uses basic session (aligns with constitution: no production security).
- Application names need not be unique (business decision: duplicates allowed for PoC simplicity).
- Deletion is implemented as soft-delete (status changed to "Deleted"); deleted records are excluded from default searches but retained in database for potential recovery. No purge functionality is implemented in this PoC.
- Data persistence via simple backend storage (database or file-based); implementation details deferred to planning phase.
- Seed data: Development environment SHALL include 20-30 sample applications with varied attributes (different vendors, statuses, user counts, costs) to adequately test search, filtering, pagination, and edge cases.
- No integration with external systems (e.g., license management tools, directory services) in scope for PoC.

## Out of Scope

- Multi-user collaboration features (comments, approvals, workflows).
- Advanced analytics or reporting dashboards.
- Bulk import/export of application data.
- Integration with external APIs (e.g., license tracking, cost management tools).
- Role-based access control or permissions.
- Performance optimization beyond basic responsiveness (aligns with constitution: no production performance requirements).

---

## SUCCESS

Spec ready for planning.
