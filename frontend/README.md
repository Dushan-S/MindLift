# MindLift Frontend

React.js (Vite) + Tailwind CSS frontend application for MindLift Mental Wellness Platform.

## Tech Stack

- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (routing)
- Zustand (state management)
- Axios (HTTP client)
- React Query (data fetching)
- Vitest (testing)

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── layout/         # Layout components
│   └── ProtectedRoute.jsx
├── pages/              # Page components
│   ├── auth/
│   ├── dashboard/
│   ├── profile/
│   └── resources/
├── services/           # API services
│   ├── api.js         # Axios instance
│   └── authService.js
├── stores/            # Zustand stores
│   └── authStore.js
├── hooks/             # Custom hooks
├── utils/             # Utility functions
├── styles/            # Global styles
├── App.jsx
└── main.jsx
```

## Setup & Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.example .env.local
```

3. Configure environment variables in `.env.local`

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

Create production build:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Linting

Check code quality:
```bash
npm run lint
```

Fix linting issues:
```bash
npm run lint:fix
```

## Testing

Run tests:
```bash
npm run test
```

Watch mode:
```bash
npm run test:ui
```

## Available Pages

- **Login** - `/login` - User authentication
- **Register** - `/register` - User registration
- **Dashboard** - `/dashboard` - Main dashboard (protected)
- **Resources** - `/resources` - Wellness resources (protected)
- **Profile** - `/profile` - User profile management (protected)

## API Integration

The frontend connects to the backend API at `http://localhost:8080/api`.

### Authentication Flow

1. User logs in via `/login`
2. JWT token is stored in Zustand store and localStorage
3. Token is automatically added to all API requests via axios interceptor
4. 401 responses redirect to login page

### Protected Routes

Routes under `/dashboard`, `/resources`, and `/profile` require authentication.

## Performance Optimizations

- Code splitting with React Router
- Lazy loading with React.lazy()
- Image optimization
- CSS purging with Tailwind
- Production minification with Terser

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
