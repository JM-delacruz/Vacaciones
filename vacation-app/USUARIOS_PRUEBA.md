# 👥 Usuarios de Prueba - Sistema Actualizado

## 🔐 Credenciales de Acceso

### SUPERADMIN
Email: admin@empresa.com
Password: 123456
### ADMINISTRADORES
Email: director@empresa.com
Password: 123456
### JEFES DE DEPARTAMENTO

**Recepción:**
Email: jefe1@empresa.com
Password: 123456
**Restaurante:**
Email: josemadelacruhe@gmail.com
Password: 123456
**Cocina:**
Email: jefe.cocina@empresa.com
Password: 123456
### EMPLEADOS

**Recepción:**
Email: ana.m@empresa.com
Password: 123456
Email: carlos.r@empresa.com
Password: 123456
**Restaurante:**
Email: mbello@empresa.com
Password: 123456
Email: pedro.s@empresa.com
Password: 123456
Email: laura.f@empresa.com
Password: 123456
---

## 📊 Datos de Prueba Incluidos

- ✅ 10 usuarios (1 superadmin, 1 admin, 3 managers, 5 empleados)
- ✅ 7 departamentos
- ✅ 3 solicitudes de vacaciones (1 aprobada, 1 pendiente, 0 rechazadas)
- ✅ 1 baja médica activa
- ✅ Diferentes municipios de Lanzarote

---

## 🧪 Escenarios de Prueba

### Escenario 1: Aprobar Solicitud Pendiente
1. Login como `laura.f@empresa.com` (tiene 1 solicitud pendiente)
2. Ver que tiene solicitud pendiente de 7 días
3. Logout
4. Login como `josemadelacruhe@gmail.com` (su jefe)
5. Ir a Panel Administración
6. Aprobar la solicitud
7. Logout
8. Login como Laura de nuevo
9. Verificar notificación y días actualizados

### Escenario 2: Gestionar Baja Activa
1. Login como admin
2. Ir a Dashboard Admin
3. Ver "Bajas Activas" (Carlos Rodríguez)
4. Dar de alta
5. Verificar que se devuelven los días

### Escenario 3: Solicitar Vacaciones en Navidad
1. Login como cualquier empleado
2. Solicitar vacaciones 23-27 diciembre
3. Verificar que detecta Navidad (25 dic)
4. Enviar solicitud

---

*Todos los usuarios deben cambiar contraseña al primer login*
