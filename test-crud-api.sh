#!/bin/bash

# Backend CRUD API Test Script
# Tests all CRUD endpoints for the Application Inventory API

BASE_URL="http://localhost:8080/api/v1"
echo "==================================="
echo "Application Inventory API - CRUD Tests"
echo "==================================="
echo ""

# Test 1: GET - List applications
echo "📋 Test 1: GET /api/v1/applications (List)"
echo "-----------------------------------"
curl -s "${BASE_URL}/applications?page=0&size=3" | python3 -m json.tool
echo ""
echo ""

# Test 2: POST - Create new application
echo "📝 Test 2: POST /api/v1/applications (Create)"
echo "-----------------------------------"
NEW_APP=$(curl -s -X POST "${BASE_URL}/applications" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Application via curl",
    "description": "Created by automated test script",
    "vendor": "TestVendor Inc.",
    "owner": "Test Owner",
    "numberOfActiveUsers": 10,
    "numberOfAllowedUsers": 50,
    "yearlyCost": 1234.56
  }')

echo "$NEW_APP" | python3 -m json.tool
APP_ID=$(echo "$NEW_APP" | python3 -c "import sys, json; print(json.load(sys.stdin)['applicationId'])" 2>/dev/null)
echo ""
echo "✅ Created application with ID: $APP_ID"
echo ""
echo ""

# Test 3: GET - Get single application by ID
echo "🔍 Test 3: GET /api/v1/applications/{id} (Get by ID)"
echo "-----------------------------------"
if [ -n "$APP_ID" ]; then
  curl -s "${BASE_URL}/applications/${APP_ID}" | python3 -m json.tool
else
  echo "❌ No APP_ID available, skipping test"
fi
echo ""
echo ""

# Test 4: PUT - Update application
echo "✏️  Test 4: PUT /api/v1/applications/{id} (Update)"
echo "-----------------------------------"
if [ -n "$APP_ID" ]; then
  curl -s -X PUT "${BASE_URL}/applications/${APP_ID}" \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Updated Test Application",
      "yearlyCost": 9999.99,
      "numberOfActiveUsers": 25
    }' | python3 -m json.tool
else
  echo "❌ No APP_ID available, skipping test"
fi
echo ""
echo ""

# Test 5: GET - Verify update
echo "✅ Test 5: GET /api/v1/applications/{id} (Verify Update)"
echo "-----------------------------------"
if [ -n "$APP_ID" ]; then
  curl -s "${BASE_URL}/applications/${APP_ID}" | python3 -m json.tool
else
  echo "❌ No APP_ID available, skipping test"
fi
echo ""
echo ""

# Test 6: DELETE - Soft delete application
echo "🗑️  Test 6: DELETE /api/v1/applications/{id} (Soft Delete)"
echo "-----------------------------------"
if [ -n "$APP_ID" ]; then
  HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" -X DELETE "${BASE_URL}/applications/${APP_ID}")
  echo "HTTP Status: $HTTP_CODE"
  if [ "$HTTP_CODE" = "204" ]; then
    echo "✅ Application deleted successfully (204 No Content)"
  else
    echo "❌ Unexpected status code: $HTTP_CODE"
  fi
else
  echo "❌ No APP_ID available, skipping test"
fi
echo ""
echo ""

# Test 7: GET - Verify application is not in list (soft deleted)
echo "🔍 Test 7: Verify Soft Delete (Should not appear in list)"
echo "-----------------------------------"
if [ -n "$APP_ID" ]; then
  echo "Searching for deleted app in active list..."
  FOUND=$(curl -s "${BASE_URL}/applications?size=100" | python3 -c "import sys, json; data=json.load(sys.stdin); print(any(app['applicationId']=='${APP_ID}' for app in data['content']))" 2>/dev/null)
  if [ "$FOUND" = "False" ]; then
    echo "✅ Application correctly excluded from active list"
  else
    echo "❌ Application still appears in active list"
  fi
else
  echo "❌ No APP_ID available, skipping test"
fi
echo ""
echo ""

# Test 8: Search functionality
echo "🔎 Test 8: Search Applications"
echo "-----------------------------------"
echo "Searching for 'Sales'..."
curl -s "${BASE_URL}/applications?q=Sales&size=3" | python3 -m json.tool
echo ""
echo ""

# Test 9: Filter by status
echo "🏷️  Test 9: Filter by Status"
echo "-----------------------------------"
echo "Filtering for INACTIVE applications..."
curl -s "${BASE_URL}/applications?status=INACTIVE&size=3" | python3 -m json.tool
echo ""
echo ""

# Test 10: Validation test (should fail)
echo "❌ Test 10: Validation Error (Missing Required Fields)"
echo "-----------------------------------"
curl -s -X POST "${BASE_URL}/applications" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "This should fail - missing required fields"
  }' | python3 -m json.tool
echo ""
echo ""

echo "==================================="
echo "✅ All tests completed!"
echo "==================================="
