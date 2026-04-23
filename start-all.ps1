Write-Host "Setting up .env files..."
$services = @("api-gateway", "identity-service", "event-service", "booking-service", "payment-service", "notification-service")

foreach ($service in $services) {
    if (Test-Path "$PWD\$service\.env.example") {
        Copy-Item -Path "$PWD\$service\.env.example" -Destination "$PWD\$service\.env" -Force
    }
}

Write-Host "Starting PostgreSQL database..."
docker-compose up -d

Write-Host "Waiting for database to initialize (10 seconds)..."
Start-Sleep -Seconds 10

Write-Host "Starting microservices in new windows..."
foreach ($service in $services) {
    Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory "$PWD\$service" -WindowStyle Normal
}

Write-Host "Starting Frontend..."
Start-Process -FilePath "npm.cmd" -ArgumentList "run dev" -WorkingDirectory "$PWD\frontend" -WindowStyle Normal

Write-Host "All services started! Frontend is running on http://localhost:3000"
