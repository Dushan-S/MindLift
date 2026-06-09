# MindLift Development Guide

Complete guide for setting up and running the MindLift application in local development environment.

## Prerequisites

Ensure you have the following installed:

- **Node.js**: 18+ (https://nodejs.org/)
- **Java 21 JDK**: (https://www.oracle.com/java/technologies/downloads/)
- **Maven**: 3.8+ (https://maven.apache.org/)
- **PostgreSQL**: 14+ (https://www.postgresql.org/)
- **Git**: (https://git-scm.com/)
- **Docker & Docker Compose**: (https://www.docker.com/) - Optional but recommended for database

## Project Structure

```
mindlift/
├── frontend/           # React.js + Vite application
├── backend/            # Spring Boot REST API
├── docker-compose.yml  # Database setup
├── README.md          # Project overview
├── DEVELOPMENT.md     # This file
└── .gitignore         # Git ignore rules
```

## Quick Start (30 minutes)

### Step 1: Clone & Navigate

```bash
git clone <repository-url>
cd mindlift
```

### Step 2: Setup Database

#### Option A: Using Docker (Recommended)

```bash
docker-compose up -d
```

This starts:
- PostgreSQL on `localhost:5432`
- pgAdmin on `http://localhost:5050` (Email: admin@mindlift.com, Password: admin)

#### Option B: Manual PostgreSQL Setup

```bash
# Create database
createdb mindlift_dev

# Create user with password
psql -c "CREATE USER mindlift WITH PASSWORD 'mindlift_password';"

# Grant privileges
psql -c "ALTER USER mindlift CREATEDB;"
```

### Step 3: Backend Setup

```bash
cd backend

# Install dependencies
mvn clean install

# Copy environment file
cp .env.example .env

# Run the application
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"
```

Backend will be available at: `http://localhost:8080`

### Step 4: Frontend Setup (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## Accessing the Application

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:8080/api
3. **Swagger API Docs**: http://localhost:8080/swagger-ui.html
4. **pgAdmin**: http://localhost:5050

## Test Credentials

After creating a test user via registration:

```
Email: test@mindlift.com
Password: TestPassword123
```

## Development Workflow

### Frontend Development

```bash
cd frontend

# Start dev server with hot reload
npm run dev

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Run tests
npm run test

# Build for production
npm run build
```

### Backend Development

```bash
cd backend

# Run with live reload (requires Spring Boot DevTools)
mvn spring-boot:run

# Run tests
mvn test

# Run specific test class
mvn test -Dtest=AuthControllerTest

# Build production jar
mvn clean package -DskipTests

# Check code quality
mvn checkstyle:check
```

## Database Management

### View Database

Access pgAdmin:
```
URL: http://localhost:5050
Email: admin@mindlift.com
Password: admin
```

### Manual Database Queries

```bash
# Connect to database
psql -U mindlift -d mindlift_dev

# View tables
\dt

# Exit
\q
```

### Flyway Migrations

Migrations are automatically applied on backend startup from `backend/src/main/resources/db/migration/`.

To add a new migration:
1. Create file: `backend/src/main/resources/db/migration/V{number}__{description}.sql`
2. Restart backend - Flyway runs on startup

Example:
```sql
-- V2__Add_sessions_table.sql
CREATE TABLE sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Debugging

### Backend Debug Mode

Add to IDE run configuration or use:

```bash
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=5005"
```

### Frontend Debug Mode

Open browser DevTools:
- Chrome/Edge: F12
- Firefox: F12
- Safari: Cmd+Option+I

### View Logs

```bash
# Backend logs
tail -f backend.log

# Check startup logs
mvn spring-boot:run | grep -E "Started|Error|Exception"
```

## Environment Variables

### Frontend (.env.local)

```
VITE_API_URL=http://localhost:8080/api
VITE_APP_NAME=MindLift
VITE_APP_VERSION=1.0.0
```

### Backend (.env)

```
SERVER_PORT=8080
SPRING_PROFILES_ACTIVE=dev
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mindlift_dev
DB_USER=mindlift
DB_PASSWORD=mindlift_password
JWT_SECRET=dev-secret-key-change-in-production-at-least-32-characters-long
```

## Common Issues

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Find process using port 8080
lsof -i :8080

# Kill process
kill -9 <PID>
```

### Database Connection Failed

```bash
# Check if PostgreSQL is running
pg_isready -h localhost -p 5432

# Check connection
psql -h localhost -U mindlift -d mindlift_dev
```

### Frontend Can't Connect to Backend

1. Verify backend is running: `curl http://localhost:8080/api/health`
2. Check `VITE_API_URL` in frontend `.env.local`
3. Ensure CORS is enabled in backend `SecurityConfig.java`

### Maven Build Fails

```bash
# Clear cache
mvn clean

# Update dependencies
mvn clean install -U

# Skip tests
mvn clean install -DskipTests
```

## Git Workflow

### Create Feature Branch

```bash
git checkout -b feature/feature-name
```

### Commit Changes

```bash
git add .
git commit -m "feat: description of changes"
```

### Push to Repository

```bash
git push origin feature/feature-name
```

### Create Pull Request

Go to GitHub and create PR with:
- Clear title
- Description of changes
- Screenshots if UI changes
- Reference any related issues

## Deployment Preparation

### Pre-Production Checklist

- [ ] Frontend production build passes: `npm run build`
- [ ] Backend jar builds successfully: `mvn clean package`
- [ ] All tests pass
- [ ] Environment variables configured
- [ ] Database migrations tested
- [ ] API documentation updated
- [ ] Security review completed

### Build Production Images

```bash
# Backend
cd backend
mvn clean package -DskipTests
docker build -t mindlift-backend:latest .

# Frontend
cd frontend
npm run build
docker build -t mindlift-frontend:latest .
```

## Performance Tips

### Frontend
- Use React DevTools Profiler
- Enable Production mode build
- Minimize bundle size: `npm run build`

### Backend
- Enable query logging: Set `hibernate.show_sql=true` in dev profile
- Use JPA QueryDSL for complex queries
- Enable Tomcat compression in production

## Additional Resources

- [React Documentation](https://react.dev)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [REST API Design](https://restfulapi.net/)

## Getting Help

1. Check documentation in frontend/README.md and backend/README.md
2. Review existing issues on GitHub
3. Check application logs for error messages
4. Search Stack Overflow for similar issues

## Support

For issues or questions, please create an issue on GitHub or contact the development team.
