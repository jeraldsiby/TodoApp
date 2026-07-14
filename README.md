# Todo Task Manager — Full Stack Application

A simple, clean full-stack to-do task management app built with **.NET Core 8** (backend) and **React + Vite** (frontend).

---

## Quick Start

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/)

### 1. Start the Backend

```bash
cd backend/TodoApp.Api
dotnet run
```

The API will start at `http://localhost:6001`. Swagger UI is available at `http://localhost:6001/swagger`.

### 2. Start the Frontend

```bash
cd frontend
npm install   # first time only
npm run dev
```

The app will open at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/todos        | List all todos     |
| GET    | /api/todos/{id}   | Get a single todo  |
| POST   | /api/todos        | Create a new todo  |
| PUT    | /api/todos/{id}   | Update a todo      |
| DELETE | /api/todos/{id}   | Delete a todo      |

---

## Architecture & Design Decisions

### Backend

- **Layered architecture**: Controller → Service → DbContext. This separates concerns cleanly and makes testing straightforward.
- **EF Core + SQLite**: Persists data to a local `todo.db` file. Zero configuration needed — the database is auto-created on first run.
- **Interface-based services**: `ITodoService` enables easy mocking for unit tests.
- **CORS configured** for `http://localhost:5173` (Vite dev server).

### Frontend

- **React + Vite**: Fast dev experience with hot module replacement.
- **Component-based**: `TodoForm` (input), `TodoItem` (display + actions), composed in `App`.
- **Client-side filtering**: All/Active/Completed filter applied locally for instant UX.
- **Axios**: Clean HTTP client with simple error handling.

### Communication

- REST over HTTP with JSON bodies.
- Frontend calls backend at `http://localhost:6001/api/todos`.
- CORS policy on backend allows the frontend origin.

---

## Assumptions & Trade-offs

| Decision | Reasoning |
|----------|-----------|
| SQLite (file-based) | Simple, no external DB server needed. Easy to swap to SQL Server/Postgres later. |
| No authentication | Kept simple for a demo. Would add JWT/cookie auth in production. |
| Client-side filtering | With small datasets, filtering in the browser is faster than extra API calls. |
| No pagination | Appropriate for small to-do lists. Would add cursor-based pagination for large datasets. |
| Single project (no solution file) | Keeps things simple. For a larger app, would separate into API, Domain, Infrastructure projects. |
| Inline validation | `Title` is required, validated in the controller. Would use FluentValidation for complex rules. |

---

## What I Would Add in Production

- **Authentication & authorization** (JWT tokens or cookie-based sessions)
- **Input validation** with FluentValidation
- **Unit & integration tests** (xUnit + WebApplicationFactory for backend, Jest/RTL for frontend)
- **Pagination & search** for large datasets
- **Optimistic UI updates** for snappier UX
- **Docker Compose** for one-command startup
- **CI/CD pipeline** with automated tests and deployment
- **Logging & monitoring** (Serilog + structured logging)
- **Rate limiting** and request throttling

---

## Project Structure

```
SampleProjects/
├── README.md
├── backend/
│   └── TodoApp.Api/
│       ├── Program.cs              # App configuration & middleware
│       ├── Controllers/            # API endpoints
│       ├── Models/                 # Data entities
│       ├── Data/                   # EF Core DbContext
│       └── Services/              # Business logic
└── frontend/
    ├── index.html
    ├── package.json
    └── src/
        ├── App.jsx                # Main component with state management
        ├── api/todoApi.js         # API communication layer
        └── components/            # Reusable UI components
```

---

## Scalability Notes

- The service layer abstracts data access, so switching from SQLite to a cloud database requires only changing the connection string and provider.
- The React frontend is stateless and can be deployed to any CDN/static host.
- The API is stateless and horizontally scalable behind a load balancer.
- Adding Redis caching in the service layer would handle high-read scenarios.
