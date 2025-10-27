#!/bin/bash

# =========================================================
# Architect Platform - Quick Setup Script
# =========================================================

echo "🏗️  Architect Platform Setup"
echo "======================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo "✅ Frontend dependencies installed"
echo ""

# Build and run with Docker Compose
echo "🚀 Building and starting services with Docker Compose..."
docker-compose up --build -d

echo ""
echo "======================================"
echo "✅ Setup Complete!"
echo "======================================"
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:8080"
echo ""
echo "📝 Default Admin Setup:"
echo "   You'll need to register the first admin user at:"
echo "   POST http://localhost:8080/api/auth/register"
echo ""
echo "   Example using curl:"
echo '   curl -X POST http://localhost:8080/api/auth/register \'
echo '     -H "Content-Type: application/json" \'
echo '     -d "{\"username\":\"admin\",\"email\":\"admin@example.com\",\"password\":\"admin123\",\"fullName\":\"Admin User\"}"'
echo ""
echo "📊 View logs:"
echo "   docker-compose logs -f"
echo ""
echo "🛑 Stop services:"
echo "   docker-compose down"
echo ""
