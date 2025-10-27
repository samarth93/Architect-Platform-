#!/bin/bash

# Architect Platform Status Check Script

echo "=============================================="
echo "   ARCHITECT PLATFORM - STATUS CHECK"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Backend
echo "🔍 Checking Backend (Port 8080)..."
BACKEND_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/api/projects)
if [ "$BACKEND_STATUS" = "200" ]; then
    echo -e "${GREEN}✅ Backend is running and responding${NC}"
    echo "   URL: http://localhost:8080"
    PROJECT_COUNT=$(curl -s http://localhost:8080/api/projects | jq '. | length')
    echo "   Projects in database: $PROJECT_COUNT"
else
    echo -e "${RED}❌ Backend is not responding${NC}"
    echo "   Expected status 200, got: $BACKEND_STATUS"
fi
echo ""

# Check Frontend
echo "🔍 Checking Frontend (Port 3000)..."
FRONTEND_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
if [ "$FRONTEND_STATUS" = "200" ]; then
    echo -e "${GREEN}✅ Frontend is running and responding${NC}"
    echo "   URL: http://localhost:3000"
else
    echo -e "${RED}❌ Frontend is not responding${NC}"
    echo "   Expected status 200, got: $FRONTEND_STATUS"
fi
echo ""

# Check Database Connection (via backend)
echo "🔍 Checking Database Connection..."
if [ "$BACKEND_STATUS" = "200" ]; then
    echo -e "${GREEN}✅ Database is connected (backend can query data)${NC}"
    echo "   MongoDB Atlas cluster: cluster0.ptktblo.mongodb.net"
    echo "   Database: architect_platform"
else
    echo -e "${RED}❌ Cannot verify database connection${NC}"
fi
echo ""

# Check Authentication
echo "🔍 Testing Authentication..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"apitest","password":"Test@123"}')

TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.token // empty')
if [ ! -z "$TOKEN" ] && [ "$TOKEN" != "null" ]; then
    echo -e "${GREEN}✅ Authentication is working${NC}"
    echo "   JWT token generated successfully"
    echo "   Token preview: ${TOKEN:0:30}..."
else
    echo -e "${YELLOW}⚠️  Authentication test failed${NC}"
    echo "   This is expected if user 'apitest' doesn't exist"
    echo "   Run ./test-apis.sh to create test data"
fi
echo ""

# Process Status
echo "🔍 Checking Running Processes..."
BACKEND_PID=$(lsof -ti:8080 2>/dev/null)
FRONTEND_PID=$(lsof -ti:3000 2>/dev/null)

if [ ! -z "$BACKEND_PID" ]; then
    echo -e "${GREEN}✅ Backend process running${NC} (PID: $BACKEND_PID)"
else
    echo -e "${RED}❌ No backend process found${NC}"
fi

if [ ! -z "$FRONTEND_PID" ]; then
    echo -e "${GREEN}✅ Frontend process running${NC} (PID: $FRONTEND_PID)"
else
    echo -e "${RED}❌ No frontend process found${NC}"
fi
echo ""

# Logs Status
echo "🔍 Checking Logs..."
if [ -f "/tmp/backend.log" ]; then
    BACKEND_LOG_SIZE=$(du -h /tmp/backend.log | cut -f1)
    echo -e "${GREEN}✅ Backend log file exists${NC} (Size: $BACKEND_LOG_SIZE)"
    echo "   Location: /tmp/backend.log"
    echo "   View: tail -f /tmp/backend.log"
else
    echo -e "${YELLOW}⚠️  Backend log file not found${NC}"
fi

if [ -f "/tmp/frontend.log" ]; then
    FRONTEND_LOG_SIZE=$(du -h /tmp/frontend.log | cut -f1)
    echo -e "${GREEN}✅ Frontend log file exists${NC} (Size: $FRONTEND_LOG_SIZE)"
    echo "   Location: /tmp/frontend.log"
    echo "   View: tail -f /tmp/frontend.log"
else
    echo -e "${YELLOW}⚠️  Frontend log file not found${NC}"
fi
echo ""

# Summary
echo "=============================================="
echo "                  SUMMARY"
echo "=============================================="

TOTAL_CHECKS=4
PASSED_CHECKS=0

if [ "$BACKEND_STATUS" = "200" ]; then ((PASSED_CHECKS++)); fi
if [ "$FRONTEND_STATUS" = "200" ]; then ((PASSED_CHECKS++)); fi
if [ ! -z "$BACKEND_PID" ]; then ((PASSED_CHECKS++)); fi
if [ ! -z "$FRONTEND_PID" ]; then ((PASSED_CHECKS++)); fi

echo "Tests Passed: $PASSED_CHECKS/$TOTAL_CHECKS"

if [ $PASSED_CHECKS -eq $TOTAL_CHECKS ]; then
    echo -e "${GREEN}✅ ALL SYSTEMS OPERATIONAL${NC}"
    echo ""
    echo "🚀 You can now:"
    echo "   • Visit frontend: http://localhost:3000"
    echo "   • Test APIs: http://localhost:8080/api/projects"
    echo "   • Run tests: ./test-apis.sh"
    echo "   • View docs: cat QUICK_START.md"
elif [ $PASSED_CHECKS -gt 0 ]; then
    echo -e "${YELLOW}⚠️  PARTIAL SYSTEM OPERATIONAL${NC}"
    echo ""
    echo "Some services need attention. Check the details above."
else
    echo -e "${RED}❌ SYSTEM NOT OPERATIONAL${NC}"
    echo ""
    echo "Please start the services:"
    echo "   Backend:  cd backend && ./mvnw spring-boot:run &"
    echo "   Frontend: cd frontend && npm run dev &"
fi

echo ""
echo "=============================================="
echo "For more details, see:"
echo "  • TEST_RESULTS.md"
echo "  • WORKFLOW_VERIFICATION.md"
echo "  • QUICK_START.md"
echo "=============================================="
