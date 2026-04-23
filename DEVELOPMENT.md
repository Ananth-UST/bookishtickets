# Development Guide

## 🐳 Docker Development Setup

This project is designed for Docker-based development with microservices architecture.

### 🚀 Quick Start

```bash
# Start all services in development mode
npm run start

# Start individual services
npm run dev:auth
npm run dev:gateway
npm run dev:events
npm run dev:bookings
npm run dev:frontend

# View logs
npm run logs

# Stop all services
npm run stop

# Clean up containers
npm run clean
```

### 🏗️ Service Architecture

```
┌─────────────────┐
│   Frontend      │
│   (React)      │
├─────────────────┤
│  API Gateway   │
│  (Express)     │
├─────────────────┤
│ Auth Service   │ Event Service  │ Booking Service
│ (JWT Auth)    │ (In-memory)   │ (Dynamic)
└─────────────────┘
```

### 📁 Development Workflow

1. **Local Development**: Each service runs in its own container
2. **Hot Reload**: Code changes automatically reload services
3. **Shared Network**: All services communicate via Docker network
4. **Environment Variables**: Centralized configuration via docker-compose

### 🔧 Configuration

- **Ports**: Auth(4001), Gateway(4000), Events(4002), Bookings(4003), Frontend(3000)
- **Network**: `app-network` bridge network
- **Environment**: Development mode with debug logging

### 🎯 Development Features

- **🔄 Live Reload**: Code changes auto-restart services
- **📝 Debug Logging**: Verbose logging for development
- **🐳 Container Isolation**: Each service in isolated container
- **🌐 Network Communication**: Services communicate via internal Docker network
- **⚙ Environment Management**: Centralized configuration via docker-compose

### 🛠️ Troubleshooting

```bash
# Check if services are running
docker ps

# Check logs for specific service
npm run logs auth-service
npm run logs api-gateway
npm run logs event-service
npm run logs booking-service
npm run logs frontend

# Rebuild specific service
docker-compose -f docker-compose.dev.yml up -d --build auth-service

# Access service shells
docker-compose -f docker-compose.dev.yml exec auth-service sh
docker-compose -f docker-compose.dev.yml exec api-gateway sh
```

## 📝 Production Deployment

For production deployment, modify docker-compose.yml with production configurations:
- Remove volume mounts
- Add production environment variables
- Configure proper networking
- Add health checks
- Set up reverse proxy
