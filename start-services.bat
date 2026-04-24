@echo off
echo Starting services locally...
echo.

echo Starting Auth Service...
cd auth-service
start "Auth Service" cmd /k "node server.js"

echo Starting API Gateway...
cd ..\api-gateway
start "API Gateway" cmd /k "node server.js"

echo Starting Event Service...
cd ..\event-service
start "Event Service" cmd /k "node server.js"

echo Starting Booking Service...
cd ..\booking-service
start "Booking Service" cmd /k "node server-simple.js"

echo Starting Frontend...
cd ..\frontend
start "Frontend" cmd /k "npm run dev"

echo.
echo All services started!
echo.
echo Access URLs:
echo Frontend: http://localhost:3000
echo API Gateway: http://localhost:4000
echo Auth Service: http://localhost:4001
echo Event Service: http://localhost:4002
echo Booking Service: http://localhost:4003
echo.
pause
