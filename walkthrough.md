# Event Ticket Booking Microservices System - Implementation Walkthrough

The microservices architecture for the Event Ticket Booking System has been successfully generated based on the final specifications. The system is DevOps and Kubernetes ready, modularized cleanly into separate services, and does not include the optional queue service per your request.

## Architecture Highlights

1. **Shared PostgreSQL DB (`docker-compose.yml`)**
   - We setup a single `postgres` container.
   - An initialization script (`postgres-init/init.sql`) auto-creates the 4 required databases (`identity_db`, `event_db`, `booking_db`, `payment_db`) when the container first starts.

2. **Microservices (Node.js/Express)**
   - **`api-gateway`** (Port 4000): Proxies routes to corresponding services.
   - **`identity-service`** (Port 4001): Merged auth & user features. Handles registration, login (JWT), and user profile.
   - **`event-service`** (Port 4002): Creates and lists events. Validates available seats.
   - **`booking-service`** (Port 4003): Communicates via HTTP to the `event-service` to reserve seats, and to the `notification-service` to emit a "booking_confirmed" event.
   - **`payment-service`** (Port 4004): Simulates processing a payment and pings the `notification-service` with a "payment_success" event.
   - **`notification-service`** (Port 4005): A pure HTTP consumer since the message queue was removed. Logs received payloads directly to the terminal console.

3. **Frontend (React / Vite)**
   - Runs on Port 3000.
   - Beautiful, modern UI (custom CSS design variables).
   - Pages include: `Register`, `Login`, `Events`, `EventDetails`, and `Dashboard`.

## Project Structure Readiness
Each service (`api-gateway`, `identity-service`, etc.) is fully self-contained and ready to be moved into a separate Git repository if needed. Inside each service folder you will find:
- A `Dockerfile` defining its Node.js 18 alpine build steps.
- A `package.json` with only the dependencies it requires.
- An `.env.example` enumerating the required config parameters.
- Structured code under `src/` organized by routes, controllers, and middlewares.

## Running the Project

You can run the full system using the instructions defined in the newly created `README.md`. 
1. Start the DB: `docker-compose up -d`
2. Start the services locally (or build the Docker images for them).
3. Open `http://localhost:3000` to interact with the system.

## Next Steps

> [!TIP]
> If this architecture aligns with your interview/learning objectives, you can now proceed to **draw an architecture diagram for your viva**, or I can **show how a request flows step-by-step** across the services!
