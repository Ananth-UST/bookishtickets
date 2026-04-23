# Event Ticket Booking Microservices System

A production-style microservices Event Ticket Booking System designed for DevOps learning, system design evaluation, and future Kubernetes deployment.

## Architecture

The system consists of the following microservices:
1. **Frontend**: React application (Vite).
2. **API Gateway**: Single entry point (Node.js/Express) running on port 4000.
3. **Identity Service**: Handles Auth & Users (JWT, PostgreSQL) on port 4001.
4. **Event Service**: Handles events (PostgreSQL) on port 4002.
5. **Booking Service**: Handles reservations (PostgreSQL) on port 4003.
6. **Payment Service**: Handles payments (PostgreSQL) on port 4004.
7. **Notification Service**: HTTP server for simulating notifications on port 4005.

All services are stateless and use environment variables for configuration.

## Prerequisites
- Node.js 18+
- Docker and Docker Compose

## Setup Instructions

### 1. Start Infrastructure (PostgreSQL)
Run the following command to start the shared PostgreSQL database container. It will automatically initialize 4 separate databases: `identity_db`, `event_db`, `booking_db`, and `payment_db`.
```bash
docker-compose up -d
```

### 2. Start Services Locally
To run each service locally (for development):

Open a new terminal for each service and run:
```bash
cd <service-folder>
npm install
node server.js
```
*(For frontend, use `npm run dev`)*

### 3. Build & Run via Docker
Each service has its own Dockerfile. To run them via Docker, build the image and run it. For example, for `identity-service`:
```bash
cd identity-service
docker build -t identity-service .
docker run -p 4001:4001 --env-file .env.example --network host identity-service
```
*(Note: adjust networking/env vars as needed based on your OS so Docker can reach `postgres_db`)*

## API Gateway Routes
- `http://localhost:4000/api/auth` -> Identity Service
- `http://localhost:4000/api/users` -> Identity Service
- `http://localhost:4000/api/events` -> Event Service
- `http://localhost:4000/api/bookings` -> Booking Service
- `http://localhost:4000/api/payments` -> Payment Service
