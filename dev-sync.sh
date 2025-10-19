#!/bin/bash
# 🚀 Script para sincronizar y desplegar el proyecto Vacation App (con URL final)

DEV_DIR="$HOME/ProyectoVacaciones/vacation-app-dev"
PROD_DIR="$HOME/ProyectoVacaciones/vacation-app"

echo "🔄 Sincronizando cambios..."
echo "Desde: $DEV_DIR"
echo "Hacia: $PROD_DIR"
echo ""

# Sincroniza sin copiar node_modules, .git, ni .vercel
rsync -av --exclude "node_modules" --exclude ".git" --exclude ".vercel" "$DEV_DIR/" "$PROD_DIR/"

if [ $? -ne 0 ]; then
  echo "❌ Error durante la sincronización."
  exit 1
fi

echo ""
echo "✅ Sincronización completada correctamente."
echo ""

# Pregunta si hacer deploy
read -p "¿Deseas hacer deploy en Vercel ahora? (s/n): " confirm

if [[ "$confirm" =~ ^[sS]$ ]]; then
  cd "$PROD_DIR"
  echo ""
  echo "🚀 Iniciando despliegue en Vercel..."
  
  DEPLOY_OUTPUT=$(vercel --prod --confirm 2>&1)
  STATUS=$?
  
  echo ""
  echo "$DEPLOY_OUTPUT"

  if [ $STATUS -eq 0 ]; then
    echo ""
    DEPLOY_URL=$(echo "$DEPLOY_OUTPUT" | grep -Eo 'https://[a-zA-Z0-9.-]+\.vercel\.app' | tail -n 1)
    if [ -n "$DEPLOY_URL" ]; then
      echo "✅ Despliegue completado correctamente."
      echo "🌍 Tu proyecto está en:"
      echo "👉 $DEPLOY_URL"
    else
      echo "⚠️ Despliegue completado, pero no se pudo detectar la URL automáticamente."
    fi
  else
    echo "❌ Error durante el despliegue."
  fi
else
  echo ""
  echo "🕓 Despliegue cancelado. Los cambios quedan sincronizados localmente."
fi
