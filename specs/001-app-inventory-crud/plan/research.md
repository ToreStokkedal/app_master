# Research — Application Inventory CRUD

## Summary of decisions (finalized)

- **Decision**: Frontend — React 18+ with TypeScript.  
  **Rationale**: Modern, component-based architecture with strong typing for maintainability; aligns with constitution's emphasis on code quality and UX. Large ecosystem for UI libraries and tooling.  
  **Alternatives considered**: Vue.js (smaller learning curve but less widespread in enterprise), Angular (more opinionated/complex for PoC scope).

- **Decision**: Backend — Java 17+ with Spring Boot 3.x (Maven build).  
  **Rationale**: Industry-standard for enterprise Java applications; excellent support for REST APIs, JPA/Hibernate, and MariaDB. Strong maintainability through well-established patterns.  
  **Alternatives considered**: Node.js/Express (simpler but different language from user preference), Quarkus (faster startup but less documentation for beginners).

- **Decision**: Database — MariaDB 10.6+ (local Docker container for development).  
  **Rationale**: Open-source MySQL-compatible RDBMS; excellent support in Spring Boot via JDBC/JPA. Simple local setup via Docker.  
  **Alternatives considered**: PostgreSQL (more features but unnecessary for PoC), H2 in-memory (no persistence between restarts).

- **Decision**: Schema Management — Manual SQL scripts (no automatic migrations).  
  **Rationale**: User explicitly requested "no automatic update of schema or data". Simple approach using versioned SQL files in `src/main/resources/db/`.  
  **Alternatives considered**: Flyway/Liquibase (automated but adds complexity contrary to user requirement).

- **Decision**: Seed Data — Static SQL file with 20-30 sample applications.  
  **Rationale**: Aligns with clarified requirement for moderate test data coverage. Manual execution to maintain control.  
  **Alternatives considered**: Programmatic seeding (more flexible but unnecessary for fixed PoC dataset).

- **Decision**: API Design — RESTful JSON over HTTP.  
  **Rationale**: Standard, simple, well-supported by Spring Boot and React ecosystem. Aligns with simplicity principle.  
  **Alternatives considered**: GraphQL (overkill for simple CRUD), gRPC (adds complexity).

- **Decision**: UI Component Library — Material-UI (MUI) or Ant Design.  
  **Rationale**: Provides professional, consistent design system out-of-the-box; supports constitution's UX excellence requirement. Both have strong React TypeScript support.  
  **Alternatives considered**: Custom CSS (time-consuming, harder to maintain consistency), Bootstrap (less modern design patterns).

- **Decision**: State Management — React Context API + hooks (useState, useEffect).  
  **Rationale**: Built-in React solution; sufficient for PoC scope without external dependencies. Aligns with simplicity principle.  
  **Alternatives considered**: Redux (overkill for simple app state), Zustand (adds dependency for marginal benefit).

- **Decision**: Validation — Client-side (React Hook Form or Formik) + server-side (Spring Validation annotations).  
  **Rationale**: Defense-in-depth for data quality; client-side provides immediate UX feedback, server-side ensures integrity.  
  **Alternatives considered**: Server-side only (poor UX), client-side only (insecure but acceptable given no-production-security stance; still use server-side for consistency).

- **Decision**: Error Handling — Standard HTTP status codes + JSON error responses.  
  **Rationale**: Industry standard; easy to consume in React. Spring Boot provides built-in exception handling.  
  **Alternatives considered**: Custom error format (unnecessary complexity).

- **Decision**: Development Environment — Local execution (npm/yarn for frontend, Maven for backend, Docker for MariaDB).  
  **Rationale**: Simple, widely understood tooling. No deployment complexity for PoC.  
  **Alternatives considered**: Docker Compose for all services (adds overhead for local dev, unnecessary given no production deployment).

## Key Technology Stack Summary

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| Frontend | React + TypeScript | 18+ | Modern, maintainable, strong typing |
| Frontend Build | Vite or Create React App | Latest | Fast dev server, simple setup |
| UI Library | Material-UI (MUI) | 5.x | Professional design system, accessibility |
| Backend | Spring Boot | 3.x | Enterprise-grade REST framework |
| Backend Language | Java | 17+ | LTS version, modern features |
| Build Tool | Maven | 3.9+ | Standard Java build tool |
| Database | MariaDB | 10.6+ | MySQL-compatible, reliable |
| ORM | Spring Data JPA (Hibernate) | Via Spring Boot | Standard JPA implementation |
| API Protocol | REST (JSON) | - | Simple, widely supported |

## Best Practices Applied

### Frontend (React)
- Component-based architecture with clear separation (presentational vs. container components)
- TypeScript interfaces for props and API responses
- Custom hooks for data fetching and state management
- Error boundaries for graceful error handling
- Responsive design using CSS Grid/Flexbox or MUI's responsive utilities
- Accessibility: semantic HTML, ARIA labels, keyboard navigation

### Backend (Spring Boot)
- Layered architecture: Controller → Service → Repository
- DTOs for API contracts (separate from entities)
- Bean Validation (JSR-380) for input validation
- Exception handling via `@ControllerAdvice`
- Consistent REST naming conventions (plural resource names, standard HTTP methods)
- Logging via SLF4J/Logback for debugging (constitution: minimal observability)

### Database
- Normalized schema design (3NF)
- Indexes on search fields (name, vendor, status)
- UUID primary keys for applications
- Soft-delete via status enum + deletedAt timestamp
- Manual migration scripts versioned as V1, V2, etc.

### Code Quality
- Consistent naming: camelCase (Java), camelCase (TypeScript)
- Clear package structure: com.example.appmaster.controller, .service, .repository, .model, .dto
- Configuration externalized to application.properties / .env files
- No magic numbers or hardcoded strings

## Open Questions / Deferred Decisions

- **UI Design System Details**: Exact color palette, typography scale deferred to implementation; use MUI defaults with minor customization for branding.
- **Pagination Strategy**: Decide between offset-based (simple) vs. cursor-based (more scalable) during implementation; recommend offset for PoC simplicity.
- **Deployment**: Not required for PoC; if needed later, consider simple JAR + static file serving or containerization.

## Next Steps

1. Generate data model (data-model.md)
2. Define API contracts (OpenAPI spec in /contracts/)
3. Create quickstart guide (quickstart.md)
4. Update agent context with technology choices
