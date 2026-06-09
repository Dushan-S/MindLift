# MindLift - AI-Powered Mental Wellness & Recovery Support Platform

A comprehensive mental wellness platform leveraging AI to provide personalized recovery support, mental health resources, and community-driven recovery tools.

## Tech Stack

- **Frontend**: React.js (Vite) + Tailwind CSS
- **Backend**: Spring Boot (Java 21, Maven)
- **Database**: PostgreSQL
- **Authentication**: JWT + Spring Security
- **API**: RESTful APIs
- **Version Control**: Git + GitHub

## Project Structure

```
mindlift/
├── frontend/                 # React.js + Vite application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   └── README.md
│
├── backend/                  # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/mindlift/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── service/
│   │   │   │   ├── repository/
│   │   │   │   ├── entity/
│   │   │   │   ├── dto/
│   │   │   │   ├── exception/
│   │   │   │   ├── security/
│   │   │   │   ├── util/
│   │   │   │   └── MindliftApplication.java
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       ├── application-dev.yml
│   │   │       └── application-prod.yml
│   │   └── test/
│   ├── pom.xml
│   ├── .env.example
│   └── README.md
│
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Node.js 18+ and npm/yarn
- Java 21 JDK
- Maven 3.8+
- PostgreSQL 14+
- Git

## Getting Started

### 1. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 2. Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 3. Database Setup

```bash
# Using Docker Compose (recommended)
docker-compose up -d

# Or manually create PostgreSQL database
createdb mindlift_dev
```

## Environment Configuration

Copy `.env.example` files and configure for your environment:
- `frontend/.env`
- `backend/application-dev.yml`

## Development Workflow

1. Create feature branches: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -m "feat: description"`
3. Push to GitHub: `git push origin feature/feature-name`
4. Create Pull Request for code review

## Documentation

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)

## License

MIT
