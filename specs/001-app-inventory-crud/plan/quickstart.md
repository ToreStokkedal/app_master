# Quickstart Guide — Application Inventory

**Purpose**: Get the Application Inventory PoC running locally for development and testing.

---

## Prerequisites

Before starting, ensure you have the following installed:

- **Java 17+** (verify with `java -version`)
- **Maven 3.9+** (verify with `mvn -version`)
- **Node.js 18+** and npm/yarn (verify with `node -v` and `npm -v`)
- **Docker Desktop** (for MariaDB container)
- **Git** (for cloning/version control)

---

## Project Structure

```
app_master/
├── backend/               # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/      # Java source code
│   │   │   └── resources/ # Config, DB scripts
│   │   └── test/          # Unit tests
│   ├── pom.xml            # Maven dependencies
│   └── README.md
├── frontend/              # React frontend
│   ├── src/               # React components
│   ├── public/            # Static assets
│   ├── package.json       # npm dependencies
│   └── README.md
├── contracts/             # API contracts
│   └── openapi.yaml
└── specs/                 # Specification docs
    └── 001-app-inventory-crud/
        ├── spec.md
        └── plan/
```

---

## Step-by-Step Setup

### 1. Start MariaDB Database

Use Docker to run MariaDB locally:

```bash
# Pull and run MariaDB container
docker run --name appmaster-db \
  -e MYSQL_ROOT_PASSWORD=rootpass \
  -e MYSQL_DATABASE=appmaster_dev \
  -e MYSQL_USER=appuser \
  -e MYSQL_PASSWORD=apppass \
  -p 3306:3306 \
  -d mariadb:10.6

# Verify container is running
docker ps | grep appmaster-db
```

**Connection Details**:
- Host: `localhost`
- Port: `3306`
- Database: `appmaster_dev`
- User: `appuser`
- Password: `apppass`

### 2. Initialize Database Schema

Navigate to backend resources directory and apply migration script:

```bash
cd backend/src/main/resources/db

# Connect to MariaDB and run schema creation
docker exec -i appmaster-db mysql -uappuser -papppass appmaster_dev < V1__create_applications_table.sql

# Verify table creation
docker exec -it appmaster-db mysql -uappuser -papppass appmaster_dev -e "SHOW TABLES;"
```

### 3. Load Seed Data

Insert 20-30 sample applications for testing:

```bash
cd backend/src/main/resources/db

# Run seed data script
docker exec -i appmaster-db mysql -uappuser -papppass appmaster_dev < seed_data.sql

# Verify data
docker exec -it appmaster-db mysql -uappuser -papppass appmaster_dev -e "SELECT COUNT(*) FROM applications;"
```

### 4. Configure Backend

Create `backend/src/main/resources/application-local.properties`:

```properties
# Database connection
spring.datasource.url=jdbc:mariadb://localhost:3306/appmaster_dev
spring.datasource.username=appuser
spring.datasource.password=apppass
spring.datasource.driver-class-name=org.mariadb.jdbc.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Server
server.port=8080

# CORS (allow frontend origin)
app.cors.allowed-origins=http://localhost:5173,http://localhost:3000
```

### 5. Start Backend Server

```bash
cd backend

# Clean and build
mvn clean install

# Run Spring Boot application (local profile)
mvn spring-boot:run -Dspring-boot.run.profiles=local

# Verify backend is running
curl http://localhost:8080/api/v1/applications?page=0&size=5
```

Expected response: JSON with paginated applications.

### 6. Configure Frontend

Create `frontend/.env.local`:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

### 7. Start Frontend Dev Server

```bash
cd frontend

# Install dependencies
npm install
# or: yarn install

# Start Vite dev server
npm run dev
# or: yarn dev

# Open browser to http://localhost:5173
```

---

## Verify Installation

### Test Backend API

```bash
# List applications (should return ~20-30 records)
curl http://localhost:8080/api/v1/applications

# Search by name
curl "http://localhost:8080/api/v1/applications?q=Salesforce"

# Get single application (replace {id} with actual UUID from list response)
curl http://localhost:8080/api/v1/applications/{id}

# Create new application
curl -X POST http://localhost:8080/api/v1/applications \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test App",
    "vendor": "Test Vendor",
    "owner": "Test Owner",
    "yearlyCost": 1000.00
  }'
```

### Test Frontend UI

1. Open browser to `http://localhost:5173`
2. Verify application list loads with sample data
3. Use search box to filter applications
4. Click on an application row to view details
5. Click "Create Application" button and submit form
6. Verify new application appears in list
7. Edit an application and verify changes persist
8. Delete an application and verify it's removed from default list

---

## Common Issues & Solutions

### Database Connection Errors

**Problem**: Backend fails to connect to MariaDB

**Solution**:
- Verify Docker container is running: `docker ps`
- Check connection details in `application-local.properties`
- Test connection: `docker exec -it appmaster-db mysql -uappuser -papppass appmaster_dev`

### Port Already in Use

**Problem**: Backend port 8080 or frontend port 5173 already occupied

**Solution**:
- Backend: Change `server.port` in `application-local.properties`
- Frontend: Change port in `vite.config.ts` or use `--port` flag: `npm run dev -- --port 3000`

### CORS Errors in Browser

**Problem**: Frontend can't access backend API (CORS errors in console)

**Solution**:
- Verify `app.cors.allowed-origins` in backend config includes frontend URL
- Restart backend after config changes

### Missing Dependencies

**Problem**: Maven or npm build fails

**Solution**:
- Backend: Run `mvn clean install -U` to force dependency update
- Frontend: Delete `node_modules` and `package-lock.json`, then `npm install` again

---

## Stopping the Environment

```bash
# Stop backend
# Ctrl+C in terminal running mvn spring-boot:run

# Stop frontend
# Ctrl+C in terminal running npm run dev

# Stop MariaDB container
docker stop appmaster-db

# Remove MariaDB container (data will be lost)
docker rm appmaster-db
```

---

## Restarting After Stopping

If you've stopped the environment and want to restart:

```bash
# Start existing MariaDB container (preserves data)
docker start appmaster-db

# Start backend
cd backend && mvn spring-boot:run -Dspring-boot.run.profiles=local

# Start frontend (in separate terminal)
cd frontend && npm run dev
```

---

## Next Steps

- Review API documentation: `contracts/openapi.yaml`
- Explore data model: `specs/001-app-inventory-crud/plan/data-model.md`
- Check feature specification: `specs/001-app-inventory-crud/spec.md`
- Add more test data by modifying `seed_data.sql` and re-running step 3

---

## Troubleshooting Logs

- **Backend logs**: Console output from `mvn spring-boot:run` (includes SQL queries if `spring.jpa.show-sql=true`)
- **Frontend logs**: Browser console (F12 Developer Tools)
- **Database logs**: `docker logs appmaster-db`
