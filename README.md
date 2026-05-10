# Taskly

A full-stack Todo application built with Spring Boot and vanilla JavaScript.

## Features

- JWT-based authentication (register, login, logout)
- BCrypt password hashing
- Full CRUD operations for todos
- Dark UI with toast notifications
- Live progress bar and task counter

## Project Structure
Taskly/
├── TasklyBackend/     # Spring Boot REST API
└── TasklyFrontend/    # HTML, CSS, JavaScript

## Tech Stack

**Backend**
- Java + Spring Boot
- Spring Security + JWT
- Spring Data JPA
- BCrypt password encoding

**Frontend**
- Vanilla JavaScript
- HTML5 + CSS3
- Fetch API

## Getting Started

### Backend

1. Clone the repo
2. Copy `application.properties.example` to `application.properties` and fill in your values
3. Run the Spring Boot app — it starts on `http://localhost:8081`

### Frontend

1. Open `TasklyFrontend/login.html` in your browser
2. Register an account and start adding todos

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /auth/register | Register a new user | No |
| POST | /auth/login | Login and get JWT token | No |
| GET | /api/v1/todo | Get all todos | Yes |
| POST | /api/v1/todo | Create a todo | Yes |
| PUT | /api/v1/todo/{id} | Update a todo | Yes |
| DELETE | /api/v1/todo/{id} | Delete a todo | Yes |

## Notes

- Each user's todos are currently shared (per-user ownership coming soon)
- Frontend communicates with backend at `http://localhost:8081`
