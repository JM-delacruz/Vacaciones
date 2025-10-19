#!/bin/bash

API_URL="https://vacation-backend-hvmu9hr3c-jm-delacruzs-projects.vercel.app/api"

echo "🚀 Creando usuarios..."

# Crear Admin
echo "Creating Admin..."
curl -X POST $API_URL/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@admin.com",
    "password": "123456",
    "role": "superadmin",
    "municipality": "Yaiza",
    "vacationDaysTotal": 48
  }'

echo ""

# Crear Manager
echo "Creating Manager..."
curl -X POST $API_URL/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Manager Test",
    "email": "manager@test.com",
    "password": "123456",
    "role": "manager",
    "municipality": "Teguise",
    "vacationDaysTotal": 48
  }'

echo ""

# Crear Employee
echo "Creating Employee..."
curl -X POST $API_URL/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Employee Test",
    "email": "employee@test.com",
    "password": "123456",
    "role": "employee",
    "municipality": "Arrecife",
    "vacationDaysTotal": 48
  }'

echo ""
echo ""
echo "✅ Usuarios creados!"
echo ""
echo "👤 Credenciales:"
echo "Admin: admin@admin.com / 123456"
echo "Manager: manager@test.com / 123456"
echo "Employee: employee@test.com / 123456"
