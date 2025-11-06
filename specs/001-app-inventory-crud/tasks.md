# Tasks: Application Inventory CRUD

Feature: Application Inventory  
Spec: /Users/tore.stokkedal/projects/app_master/specs/001-app-inventory-crud/spec.md  
Last Updated: 2025-11-05 (synced with spec clarifications)

**Recent Updates**:
- Added timestamp handling requirements (UTC storage, local timezone display with format "MMM D, YYYY, h:mm A")
- Clarified pagination specifics (client-side, page size selector 10/25/50, default 25)
- Clarified sorting behavior (name column only, sortable with visual indicator)
- Enhanced soft-delete details (status → Deleted, deletedAt timestamp set)
- Added currency validation precision (exactly 2 decimal places)
- Added T024a: timestamp formatting utility

Phases:
- Phase 1: Setup (project initialization)
- Phase 2: Foundational (blocking prerequisites for all user stories)
- Phase 3: User Story 1 - Search & List Applications (P1)
- Phase 4: User Story 2 - Application Maintenance CRUD (P2)
- Final Phase: Polish & Cross-cutting Concerns

---

## Phase 1 — Setup (project initialization)

**Goal**: Initialize project structure, database, and development environment

**Tasks**:

- [X] T001 Create backend Spring Boot project structure at /Users/tore.stokkedal/projects/app_master/backend using Maven archetype
- [X] T002 Create frontend React TypeScript project structure at /Users/tore.stokkedal/projects/app_master/frontend using Vite
- [X] T003 [P] Set up MariaDB Docker container and verify connection per quickstart guide
- [X] T004 [P] Create database schema migration script at /Users/tore.stokkedal/projects/app_master/backend/src/main/resources/db/V1__create_applications_table.sql
- [X] T005 [P] Create seed data script at /Users/tore.stokkedal/projects/app_master/backend/src/main/resources/db/seed_data.sql with 25 sample applications
- [X] T006 Configure backend application properties at /Users/tore.stokkedal/projects/app_master/backend/src/main/resources/application-local.properties for MariaDB connection
- [X] T007 [P] Configure frontend environment variables at /Users/tore.stokkedal/projects/app_master/frontend/.env.local for API base URL
- [X] T008 [P] Install and configure Material-UI or Ant Design in frontend package.json
- [X] T009 Execute database schema creation and seed data loading per quickstart guide step 2-3
- [X] T010 Verify backend starts successfully and connects to database

---

## Phase 2 — Foundational (blocking prerequisites)

**Goal**: Implement core models, repository layer, and shared infrastructure needed by all user stories

**Foundational Tasks** (MUST complete before user story implementation):

- [X] T011 Create Application entity at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/model/Application.java with all fields per data model (ensure timestamps use UTC via @CreatedDate/@LastModifiedDate)
- [X] T012 Create ApplicationStatus enum at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/model/ApplicationStatus.java with values: Active, Inactive, Deprecated, Under Review, Deleted
- [X] T013 Create ApplicationRepository interface at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/repository/ApplicationRepository.java extending JpaRepository with custom queries excluding Deleted status by default
- [X] T014 Create ApplicationDTO at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/dto/ApplicationDTO.java for API responses (timestamps as ISO 8601 UTC strings)
- [X] T015 Create ApplicationCreateRequest DTO at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/dto/ApplicationCreateRequest.java with validation annotations for required fields and currency format
- [X] T016 Create ApplicationUpdateRequest DTO at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/dto/ApplicationUpdateRequest.java with validation annotations
- [X] T017 Create ApplicationMapper utility at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/mapper/ApplicationMapper.java for entity-DTO conversions (ensure UTC timestamp handling)
- [X] T018 Create ErrorResponse DTO at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/dto/ErrorResponse.java for standard error handling
- [X] T019 Create GlobalExceptionHandler at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/exception/GlobalExceptionHandler.java with @ControllerAdvice
- [X] T020 [P] Create API client utility at /Users/tore.stokkedal/projects/app_master/frontend/src/services/api.ts with base configuration, error handling, and Axios interceptors
- [X] T021 [P] Create TypeScript interfaces at /Users/tore.stokkedal/projects/app_master/frontend/src/types/Application.ts matching backend DTOs (timestamps as Date objects for local timezone conversion)
- [X] T022 [P] Create shared UI components: Layout at /Users/tore.stokkedal/projects/app_master/frontend/src/components/Layout.tsx
- [X] T023 [P] Create shared UI components: LoadingSpinner at /Users/tore.stokkedal/projects/app_master/frontend/src/components/LoadingSpinner.tsx
- [X] T024 [P] Create shared UI components: ErrorMessage at /Users/tore.stokkedal/projects/app_master/frontend/src/components/ErrorMessage.tsx
- [X] T024a [P] Create timestamp formatting utility at /Users/tore.stokkedal/projects/app_master/frontend/src/utils/dateFormatter.ts to convert UTC timestamps to local timezone with format "MMM D, YYYY, h:mm A"

---

## Phase 3 — User Story 1: Search & List Applications (Priority P1)

**Goal**: Users can search and browse the application inventory to find applications by name, vendor, number of registered users, or status

**Independent Test**: Using the UI, search for an application by name or vendor, verify the list displays results, and open an application to view its details

**Acceptance Scenarios**:

1. Search term returns matching applications with name, vendor, status, and user count displayed
2. Filter by status shows only applications with that status (Deleted status excluded by default)
3. Click on application row opens detail view with timestamps displayed in local timezone
4. Navigate through paginated results using page numbers or next/prev buttons; page size selector (10/25/50 items) with default 25
5. Sort by name column (ascending/descending) with visual indicator; vendor and status columns in fixed order

**Implementation Tasks**:

- [X] T025 [US1] Add custom query methods to ApplicationRepository at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/repository/ApplicationRepository.java for search by name, vendor, user count, and status (exclude Deleted by default)
- [X] T026 [US1] Create ApplicationService at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/service/ApplicationService.java with searchApplications method implementing default exclusion of Deleted status and alphabetical name sorting
- [X] T027 [US1] Implement GET /api/v1/applications endpoint in ApplicationController at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/controller/ApplicationController.java with query params for search, status filter, and pagination (note: sorting handled client-side)
- [X] T028 [US1] Implement GET /api/v1/applications/{id} endpoint in ApplicationController for single application retrieval
- [X] T029 [US1] Add validation for pagination parameters (page >= 0, size 1-100) in ApplicationController
- [X] T030 [P] [US1] Create ApplicationList component at /Users/tore.stokkedal/projects/app_master/frontend/src/components/ApplicationList.tsx with table view, search box, status filter, client-side pagination controls (page size selector: 10/25/50, default 25), and sortable name column with visual indicator
- [X] T031 [P] [US1] Create ApplicationListItem component (handled by TableRow in ApplicationList)
- [X] T032 [P] [US1] Create ApplicationDetail component at /Users/tore.stokkedal/projects/app_master/frontend/src/components/ApplicationDetail.tsx displaying all application attributes with timestamps in local timezone format "MMM D, YYYY, h:mm A"
- [X] T033 [US1] Create useApplications custom hook at /Users/tore.stokkedal/projects/app_master/frontend/src/hooks/useApplications.ts for data fetching, client-side search/filtering/sorting, and pagination state management (page size, current page)
- [X] T034 [US1] Create ApplicationsPage at /Users/tore.stokkedal/projects/app_master/frontend/src/pages/ApplicationsPage.tsx wiring ApplicationList and search/filter controls
- [X] T035 [US1] Implement empty state UI in ApplicationList when no results found
- [X] T036 [US1] Implement result highlighting for search terms in ApplicationList
- [X] T037 [US1] Add URL query parameters for search, filter, and page state to enable bookmarking and sharing

**Dependencies**: Requires Phase 2 (Foundational) complete

**Parallel Opportunities**: T030-T032 (frontend components) can be developed in parallel after API contracts are stable

---

## Phase 4 — User Story 2: Application Maintenance CRUD (Priority P2)

**Goal**: Users can maintain application records by creating new entries, updating existing information, and removing applications from the inventory

**Independent Test**: Through the UI, create a new application, update a field (e.g., yearly cost), verify changes persist, and delete an application to confirm removal from the list

**Acceptance Scenarios**:

1. Create form with required fields creates new application with status "Active" by default
2. Edit form persists changes visible in both list and detail views with updated timestamps
3. Delete confirmation marks application as deleted (soft-delete, status → "Deleted", deletedAt timestamp set) and removes from default search
4. Validation errors displayed inline for missing or invalid required fields (name, vendor, owner required; yearlyCost 2 decimals, non-negative)

**Implementation Tasks**:

- [X] T038 [US2] Add createApplication method to ApplicationService at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/service/ApplicationService.java with default status "Active" and validation
- [X] T039 [US2] Add updateApplication method to ApplicationService with field validation and timestamp update logic
- [X] T040 [US2] Add softDeleteApplication method to ApplicationService that sets status to "Deleted", updates deletedAt timestamp to current UTC time, and excludes from default queries
- [X] T041 [US2] Implement POST /api/v1/applications endpoint in ApplicationController with @Valid annotation for ApplicationCreateRequest (default status "Active", timestamps auto-generated)
- [X] T042 [US2] Implement PUT /api/v1/applications/{id} endpoint in ApplicationController with @Valid annotation for ApplicationUpdateRequest (updatedAt timestamp auto-updated)
- [X] T043 [US2] Implement DELETE /api/v1/applications/{id} endpoint in ApplicationController for soft-delete (status → Deleted, deletedAt set, returns 204 No Content)
- [X] T044 [US2] Add validation for yearlyCost (non-negative, exactly 2 decimal places using @Digits(integer=10, fraction=2)) in ApplicationCreateRequest and ApplicationUpdateRequest using Bean Validation annotations
- [X] T045 [US2] Add validation for numberOfActiveUsers and numberOfAllowedUsers (non-negative using @Min(0)) in request DTOs
- [X] T046 [P] [US2] Create ApplicationForm component at /Users/tore.stokkedal/projects/app_master/frontend/src/components/ApplicationForm.tsx with fields for all application attributes (timestamps read-only, displayed in local timezone)
- [X] T047 [US2] Integrate React Hook Form or Formik in ApplicationForm for client-side validation and form state management (implemented custom validation)
- [X] T048 [US2] Implement field validation in ApplicationForm: required fields (name, vendor, owner), currency format for yearlyCost (2 decimals, non-negative), non-negative integers for user counts
- [X] T049 [US2] Create CreateApplicationPage at /Users/tore.stokkedal/projects/app_master/frontend/src/pages/CreateApplicationPage.tsx rendering ApplicationForm in create mode
- [X] T050 [US2] Create EditApplicationPage at /Users/tore.stokkedal/projects/app_master/frontend/src/pages/EditApplicationPage.tsx rendering ApplicationForm in edit mode with pre-populated data
- [X] T051 [US2] Implement delete confirmation modal component at /Users/tore.stokkedal/projects/app_master/frontend/src/components/DeleteConfirmationModal.tsx
- [X] T052 [US2] Add create, update, and delete API methods to api.ts service
- [X] T053 [US2] Implement success/error toast notifications in ApplicationForm and ApplicationsPage using UI library notification system
- [X] T054 [US2] Add "Create Application" button to ApplicationsPage linking to CreateApplicationPage
- [X] T055 [US2] Add "Edit" and "Delete" buttons to ApplicationDetail component
- [X] T056 [US2] Handle validation error responses from backend and display field-level errors in ApplicationForm
- [X] T057 [US2] Refresh application list after create, update, or delete operations

**Dependencies**: Requires Phase 2 (Foundational) and Phase 3 (US1 list view for refresh) complete

**Parallel Opportunities**: T046-T051 (frontend forms and modals) can be developed in parallel after API contracts are stable

---

## Final Phase — Polish & Cross-Cutting Concerns

**Goal**: Enhance user experience, add documentation, and prepare for handoff

**Tasks**:

- [X] T058 [P] Add loading states to all data fetching operations in frontend
- [X] T059 [P] Implement error boundaries in React app at /Users/tore.stokkedal/projects/app_master/frontend/src/components/ErrorBoundary.tsx
- [X] T060 [P] Add proper CORS configuration in Spring Boot at /Users/tore.stokkedal/projects/app_master/backend/src/main/java/com/appmaster/config/CorsConfig.java
- [X] T061 [P] Add responsive design breakpoints and mobile-friendly layouts to ApplicationList and ApplicationForm
- [X] T062 [P] Implement keyboard navigation support for ApplicationList and forms
- [X] T063 [P] Add ARIA labels and semantic HTML for accessibility compliance
- [X] T064 Create backend README at /Users/tore.stokkedal/projects/app_master/backend/README.md with setup instructions, API endpoints, and architecture overview
- [X] T065 Create frontend README at /Users/tore.stokkedal/projects/app_master/frontend/README.md with setup instructions, component structure, and development guidelines
- [X] T066 Document OpenAPI contract usage and examples at /Users/tore.stokkedal/projects/app_master/contracts/README.md
- [X] T067 [P] Add input sanitization for text fields to prevent XSS (basic, per constitution: no production security)
- [X] T068 Test end-to-end user flows per acceptance scenarios in spec.md and document any issues

---

## Dependencies & Execution Order

### High-Level Flow

```
Phase 1 (Setup) 
  → Phase 2 (Foundational) 
    → Phase 3 (US1: Search & List) — RECOMMENDED MVP SCOPE
      → Phase 4 (US2: CRUD Maintenance)
        → Final Phase (Polish)
```

### User Story Dependencies

- **US1 (Search & List)**: No dependencies on other user stories; can be implemented immediately after Foundational phase
- **US2 (CRUD Maintenance)**: Depends on US1 for list refresh functionality

### Critical Path Tasks

1. Setup (T001-T010): Blocking all development
2. Foundational (T011-T024): Blocking all user story implementation
3. US1 Core (T025-T029, T030-T034): Blocking US2 refresh functionality

---

## Parallel Execution Examples

### Phase 2 (Foundational) Parallelization

After T011-T019 (backend models and error handling):
- **Track A**: T020-T021 (frontend API client and types)
- **Track B**: T022-T024 (shared UI components)

### Phase 3 (US1) Parallelization

After T025-T029 (backend endpoints stable):
- **Track A**: T030-T032 (UI components)
- **Track B**: T033 (data hooks)
- **Track C**: T035-T037 (UI enhancements)

Then integrate: T034 (page assembly)

### Phase 4 (US2) Parallelization

After T038-T045 (backend CRUD endpoints stable):
- **Track A**: T046-T051 (forms and modals)
- **Track B**: T052-T053 (API integration and notifications)

Then integrate: T054-T057 (page wiring and refresh logic)

---

## Implementation Strategy

### MVP First (Recommended)

**Minimum Viable Product**: Deliver User Story 1 (Search & List) as initial working increment

**MVP Scope**:
- Phase 1: Setup (T001-T010)
- Phase 2: Foundational (T011-T024)
- Phase 3: User Story 1 (T025-T037)

**Outcome**: Users can search, filter, paginate, and view application details

**Estimated Effort**: ~40% of total tasks

**Benefits**:
- Demonstrates core value quickly
- Validates architecture and tech stack choices
- Provides working system for early feedback
- Reduces risk before investing in CRUD operations

### Incremental Delivery After MVP

After MVP validated:
1. **Iteration 2**: Phase 4 (US2 CRUD) - T038-T057
2. **Iteration 3**: Final Phase (Polish) - T058-T068

---

## Deliverables & Paths

- **Tasks file**: /Users/tore.stokkedal/projects/app_master/specs/001-app-inventory-crud/tasks.md
- **Spec**: /Users/tore.stokkedal/projects/app_master/specs/001-app-inventory-crud/spec.md
- **Data model**: /Users/tore.stokkedal/projects/app_master/specs/001-app-inventory-crud/plan/data-model.md
- **Contracts**: /Users/tore.stokkedal/projects/app_master/contracts/openapi.yaml
- **Quickstart**: /Users/tore.stokkedal/projects/app_master/specs/001-app-inventory-crud/plan/quickstart.md

---

## Summary

- **Total tasks**: 69 (added T024a for timestamp formatting utility)
- **Setup phase**: 10 tasks
- **Foundational phase**: 15 tasks (added T024a)
- **User Story 1 (P1)**: 13 tasks
- **User Story 2 (P2)**: 20 tasks
- **Polish phase**: 11 tasks
- **Parallel opportunities**: 24 tasks marked [P]
- **MVP scope**: 38 tasks (Setup + Foundational + US1)

---

## Validation Checklist

✅ All tasks follow checklist format (- [ ] TID [P?] [Story?] Description with file path)  
✅ Each user story has implementation tasks covering models, services, endpoints, and UI  
✅ Dependencies clearly documented (US2 depends on US1)  
✅ Parallel opportunities identified and marked [P]  
✅ Independent test criteria specified per user story  
✅ MVP scope clearly defined (US1 only)  
✅ File paths are absolute and specific  
✅ Tasks organized by user story priority from spec.md

