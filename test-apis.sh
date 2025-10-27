#!/bin/bash

# API Testing Script for Architect Platform

BASE_URL="http://localhost:8080"

echo "========================================="
echo "ARCHITECT PLATFORM API TESTS"
echo "========================================="
echo ""

# Test 1: Health check (Get all projects)
echo "📝 Test 1: GET /api/projects (should return empty array or projects)"
curl -s -X GET "$BASE_URL/api/projects" | jq . || echo "❌ Failed"
echo ""

# Test 2: Register a new user
echo "📝 Test 2: POST /api/auth/register"
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "apitest",
    "email": "apitest@example.com",
    "password": "Test@123",
    "fullName": "API Test User"
  }')
echo "$REGISTER_RESPONSE" | jq .
echo ""

# Test 3: Login
echo "📝 Test 3: POST /api/auth/login"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "apitest",
    "password": "Test@123"
  }')
echo "$LOGIN_RESPONSE" | jq .

TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.token // empty')

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo "❌ Login failed - No token received"
  echo "Full response: $LOGIN_RESPONSE"
  echo ""
  echo "⚠️  SKIPPING AUTHENTICATED TESTS"
  exit 1
else
  echo "✅ Login successful! Token: ${TOKEN:0:30}..."
fi
echo ""

# Test 4: Create a project (requires authentication)
echo "📝 Test 4: POST /api/projects (with authentication)"
CREATE_PROJECT=$(curl -s -X POST "$BASE_URL/api/projects" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Modern Office Complex",
    "description": "A state-of-the-art office building with sustainable design",
    "category": "commercial",
    "location": "Downtown, City",
    "client": "Tech Corp",
    "status": "Completed",
    "area": 5000.0,
    "duration": "18 months",
    "features": ["Green Building", "Smart Systems", "Open Spaces"],
    "context": "Client needed a modern workspace",
    "designProcess": "Collaborative design with sustainability focus",
    "impact": "Award-winning green building"
  }')
echo "$CREATE_PROJECT" | jq .
PROJECT_ID=$(echo "$CREATE_PROJECT" | jq -r '.id // empty')
echo ""

# Test 5: Get all projects
echo "📝 Test 5: GET /api/projects (should now have 1 project)"
curl -s -X GET "$BASE_URL/api/projects" | jq .
echo ""

# Test 6: Get project by ID
if [ ! -z "$PROJECT_ID" ]; then
  echo "📝 Test 6: GET /api/projects/$PROJECT_ID"
  curl -s -X GET "$BASE_URL/api/projects/$PROJECT_ID" | jq .
  echo ""
fi

# Test 7: Update project
if [ ! -z "$PROJECT_ID" ]; then
  echo "📝 Test 7: PUT /api/projects/$PROJECT_ID (with authentication)"
  curl -s -X PUT "$BASE_URL/api/projects/$PROJECT_ID" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d '{
      "title": "Modern Office Complex - Updated",
      "description": "An award-winning office building",
      "category": "commercial",
      "location": "Downtown, City",
      "client": "Tech Corp",
      "status": "Completed",
      "area": 5500.0,
      "duration": "20 months",
      "features": ["Green Building", "Smart Systems", "Open Spaces", "Rooftop Garden"],
      "context": "Client needed a modern workspace",
      "designProcess": "Collaborative design with sustainability focus",
      "impact": "Award-winning LEED certified building"
    }' | jq .
  echo ""
fi

# Test 8: Search projects
echo "📝 Test 8: GET /api/projects/search?query=Office"
curl -s -X GET "$BASE_URL/api/projects/search?query=Office" | jq .
echo ""

# Test 9: Get projects by category
echo "📝 Test 9: GET /api/projects/category/commercial"
curl -s -X GET "$BASE_URL/api/projects/category/commercial" | jq .
echo ""

# Test 10: Upload a photo
echo "📝 Test 10: POST /api/photos/upload (with authentication)"
if [ ! -z "$PROJECT_ID" ]; then
  UPLOAD_PHOTO=$(curl -s -X POST "$BASE_URL/api/photos/upload" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d "{
      \"projectId\": \"$PROJECT_ID\",
      \"filename\": \"office_exterior.jpg\",
      \"url\": \"https://example.com/photos/office_exterior.jpg\",
      \"description\": \"Modern office exterior view\",
      \"type\": \"exterior\",
      \"fileSize\": 2048000,
      \"width\": 1920,
      \"height\": 1080
    }")
  echo "$UPLOAD_PHOTO" | jq .
  PHOTO_ID=$(echo "$UPLOAD_PHOTO" | jq -r '.id // empty')
  echo ""
fi

# Test 11: Get all photos
echo "📝 Test 11: GET /api/photos"
curl -s -X GET "$BASE_URL/api/photos" | jq .
echo ""

# Test 12: Get photos by project
if [ ! -z "$PROJECT_ID" ]; then
  echo "📝 Test 12: GET /api/photos/project/$PROJECT_ID"
  curl -s -X GET "$BASE_URL/api/photos/project/$PROJECT_ID" | jq .
  echo ""
fi

echo "========================================="
echo "✅ API TESTS COMPLETED"
echo "========================================="
