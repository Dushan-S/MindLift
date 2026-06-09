# MindLift Backend

Spring Boot REST API backend for MindLift Mental Wellness Platform.

## Tech Stack

- Java 21
- Spring Boot 3.1.5
- Spring Security + JWT
- Spring Data JPA
- PostgreSQL
- Maven
- Flyway (Database Migrations)
- Swagger/OpenAPI 3.0

## Project Structure

```
src/main/java/com/mindlift/
├── config/              # Configuration classes
├── controller/          # REST controllers
├── service/            # Business logic
├── repository/         # Data access layer
├── entity/             # JPA entities
├── dto/                # Data transfer objects
├── security/           # Security configuration & JWT
├── exception/          # Custom exceptions
├── util/               # Utility classes
└── MindliftApplication.java
```

## Prerequisites

- Java 21 JDK
- Maven 3.8+
- PostgreSQL 14+

## Setup & Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
mvn clean install
```

3. Create PostgreSQL database:
```bash
createdb mindlift_dev
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Update `.env` with your database credentials

## Running the Application

### Development Mode

```bash
# Using Maven
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=dev"

# Or using IDE (set SPRING_PROFILES_ACTIVE=dev)
```

### Production Build

```bash
mvn clean package -DskipTests
java -jar target/mindlift-1.0.0-SNAPSHOT.jar
```

## Database Migrations

Flyway is configured to run migrations automatically on startup from `src/main/resources/db/migration/`.

Migration files follow the naming convention: `V{number}__{description}.sql`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Documentation
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI Spec: `http://localhost:8080/v3/api-docs`

## Configuration Files

### application.yml
Main configuration with common settings for all environments.

### application-dev.yml
Development-specific configuration (DDL auto, verbose logging).

### application-prod.yml
Production-specific configuration (environment variables, security).

## Security

- JWT-based authentication
- CORS configured for frontend communication
- Password encryption with BCrypt
- Input validation with Jakarta Bean Validation
- Global exception handling

## Environment Variables

For production deployment, set these environment variables:

```bash
SPRING_PROFILES_ACTIVE=prod
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=mindlift_prod
DB_USER=db-user
DB_PASSWORD=db-password
JWT_SECRET=your-secret-key-min-32-chars
```

## Testing

Run tests:
```bash
mvn test
```

Run tests with coverage:
```bash
mvn test jacoco:report
```

## Build & Deployment

### Docker Build (Optional)

Create a `Dockerfile`:
```dockerfile
FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY target/mindlift-1.0.0-SNAPSHOT.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Build image:
```bash
docker build -t mindlift:latest .
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check credentials in `.env` or `application.yml`
- Verify database exists: `psql -l | grep mindlift`

### JWT Token Issues
- Change `JWT_SECRET` to a secure value (min 32 characters)
- Ensure token is sent in `Authorization: Bearer {token}` header

### Flyway Migration Errors
- Check migration SQL syntax
- Ensure migrations are in correct format: `V{num}__{desc}.sql`
- View Flyway logs for detailed errors

## License

MIT
