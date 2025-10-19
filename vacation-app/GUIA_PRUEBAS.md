# 🧪 Guía de Pruebas - Sistema de Vacaciones

## ✅ Checklist de Funcionalidades

### 1. Login y Seguridad

- [ ] Login con credenciales correctas
- [ ] Login con credenciales incorrectas (debe fallar)
- [ ] Cambio obligatorio de contraseña inicial
- [ ] Validación de fortaleza de contraseña
- [ ] Recordar email funciona
- [ ] Cerrar sesión correctamente
- [ ] Botón de mostrar/ocultar contraseña

### 2. Dashboard Empleado

- [ ] Ver días disponibles correctamente
- [ ] Ver días usados
- [ ] Porcentaje de uso correcto
- [ ] Todos los botones navegables
- [ ] Información de municipio visible
- [ ] Estado "Activo" mostrado

### 3. Solicitar Vacaciones

- [ ] Seleccionar fechas funciona
- [ ] Cálculo automático de días
- [ ] Detección de festivos correcta
- [ ] Validación de días disponibles
- [ ] Envío de solicitud exitoso
- [ ] Notificación de envío aparece
- [ ] Botón calcular funciona
- [ ] No permite fechas pasadas

### 4. Historial de Solicitudes

- [ ] Ver todas las solicitudes
- [ ] Filtrar por estado (pendiente/aprobada/rechazada)
- [ ] Ver detalles de solicitud
- [ ] Colores según estado correctos
- [ ] Fechas formateadas correctamente

### 5. Registrar Baja Médica

- [ ] Seleccionar tipo de baja
- [ ] Adjuntar documento funciona
- [ ] Preview de imagen se muestra
- [ ] Cálculo de días festivos correcto
- [ ] Solo descuenta festivos
- [ ] Envío exitoso
- [ ] Actualiza días usados

### 6. Calendario

- [ ] Ver festivos del municipio
- [ ] Ver vacaciones propias
- [ ] Navegación entre meses
- [ ] Colores diferenciados
- [ ] Leyenda visible y clara

### 7. Estadísticas

- [ ] Gráfico circular funciona
- [ ] Datos correctos
- [ ] Timeline de solicitudes
- [ ] Comparativa mensual
- [ ] Responsive en móvil

### 8. Notificaciones

- [ ] Campana muestra cantidad
- [ ] Lista de notificaciones
- [ ] Marcar como leída funciona
- [ ] Contador disminuye
- [ ] Mensajes claros

### 9. Panel Administración (Manager/Admin)

- [ ] Ver solicitudes pendientes
- [ ] Aprobar solicitud funciona
- [ ] Rechazar con motivo funciona
- [ ] Ver detalles de empleado
- [ ] Filtros funcionan
- [ ] Navegación a perfil empleado

### 10. Solicitar para Empleados (Manager/Admin)

- [ ] Lista de empleados visible
- [ ] Seleccionar empleado funciona
- [ ] Cálculo automático correcto
- [ ] Validación de días disponibles
- [ ] Envío exitoso
- [ ] Empleado recibe notificación

### 11. Registrar Baja Empleados (Manager/Admin)

- [ ] Lista de empleados del equipo
- [ ] Seleccionar empleado funciona
- [ ] Cálculo de festivos correcto
- [ ] Adjuntar parte médico
- [ ] Registro exitoso
- [ ] Se descuentan días al empleado

### 12. Dashboard Admin

- [ ] Estadísticas generales correctas
- [ ] Bajas activas mostradas
- [ ] Dar de alta funciona
- [ ] Días devueltos correctamente
- [ ] Vacaciones actuales listadas
- [ ] Próximas vacaciones (30 días)
- [ ] Estadísticas por departamento
- [ ] Expandir/contraer departamentos

### 13. Gestión de Usuarios (Admin)

- [ ] Lista de usuarios completa
- [ ] Crear nuevo usuario
- [ ] Editar usuario existente
- [ ] Cambiar rol funciona
- [ ] Cambiar departamento funciona
- [ ] Eliminar usuario (con confirmación)
- [ ] Filtros por rol
- [ ] Búsqueda por nombre/email

### 14. Gestión de Departamentos (Admin)

- [ ] Lista de departamentos
- [ ] Crear departamento nuevo
- [ ] Asignar jefe de departamento
- [ ] Editar departamento
- [ ] Eliminar departamento
- [ ] Ver empleados del departamento
- [ ] Reasignar empleados

### 15. Cambiar Contraseña

- [ ] Acceso desde dashboard
- [ ] Validación de contraseña actual
- [ ] Validación de fortaleza
- [ ] Confirmación de contraseña
- [ ] Cambio exitoso
- [ ] Indicador de fortaleza
- [ ] Mostrar/ocultar contraseñas

### 16. PWA (Progressive Web App)

- [ ] Manifest.json correcto
- [ ] Service Worker registrado
- [ ] Instalable en Android
- [ ] Instalable en iOS
- [ ] Icono visible
- [ ] Funciona offline (básico)
- [ ] Splash screen

### 17. Responsive Design

- [ ] Funciona en móvil (< 480px)
- [ ] Funciona en tablet (480-768px)
- [ ] Funciona en desktop (> 768px)
- [ ] No hay scroll horizontal
- [ ] Botones clickeables en móvil
- [ ] Textos legibles

### 18. Rendimiento

- [ ] Carga inicial < 3 segundos
- [ ] Navegación fluida
- [ ] Sin errores en consola
- [ ] Sin warnings críticos
- [ ] Imágenes optimizadas
- [ ] Build < 300KB gzip

---

## 🧑‍💻 Casos de Prueba Específicos

### Caso 1: Solicitud de Vacaciones con Festivos

**Pasos:**
1. Login como empleado
2. Solicitar vacaciones del 23 al 27 de diciembre
3. Verificar que detecta el 25 de diciembre (Navidad)
4. Confirmar que muestra "5 días naturales, 1 festivo"
5. Enviar solicitud

**Resultado esperado:** ✅ Solicitud enviada, descuenta 5 días

### Caso 2: Baja Médica con Festivos

**Pasos:**
1. Login como empleado
2. Registrar baja del 1 al 6 de enero
3. Verificar que detecta el 6 de enero (Reyes)
4. Confirmar que solo descuenta 1 día (el festivo)
5. Enviar

**Resultado esperado:** ✅ Baja registrada, descuenta 1 día

### Caso 3: Aprobación de Solicitud

**Pasos:**
1. Login como empleado, solicitar vacaciones
2. Logout
3. Login como manager/admin
4. Ir a Panel Administración
5. Aprobar la solicitud
6. Logout
7. Login como empleado original
8. Verificar notificación de aprobación
9. Verificar días actualizados

**Resultado esperado:** ✅ Solicitud aprobada, días descontados, notificación recibida

### Caso 4: Sin Días Disponibles

**Pasos:**
1. Login como empleado con 0 días disponibles
2. Intentar solicitar vacaciones
3. Calcular días

**Resultado esperado:** ❌ Error "No tienes días suficientes"

### Caso 5: Primer Login - Cambio Obligatorio

**Pasos:**
1. Crear usuario nuevo con password "123456"
2. Login con ese usuario
3. Intentar acceder al dashboard

**Resultado esperado:** 🔒 Redirige a cambiar contraseña, no permite avanzar

---

## 📊 Reporte de Bugs

Si encuentras algún bug, reporta:
- ¿Qué intentabas hacer?
- ¿Qué pasó?
- ¿Qué esperabas que pasara?
- ¿Pasos para reproducir?
- Captura de pantalla (si aplica)
