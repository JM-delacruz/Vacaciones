# 🏖️ Sistema de Gestión de Vacaciones

Sistema completo para gestionar vacaciones y bajas médicas según el **Convenio Colectivo de Hostelería** (48 días anuales).

## 🌐 Demo en Vivo

**URL:** https://gestion-vacaciones.netlify.app

## ✨ Características

### 👥 Para Empleados
- ✅ Solicitar vacaciones
- ✅ Ver historial de solicitudes
- ✅ Registrar bajas médicas
- ✅ Calendario personal
- ✅ Estadísticas de uso
- ✅ Notificaciones en tiempo real

### 👔 Para Managers
- ✅ Todo lo anterior +
- ✅ Aprobar/rechazar solicitudes
- ✅ Gestionar vacaciones del equipo
- ✅ Registrar bajas de empleados
- ✅ Vista de departamento

### 🔐 Para Administradores
- ✅ Todo lo anterior +
- ✅ Gestión completa de usuarios
- ✅ Gestión de departamentos
- ✅ Dashboard global
- ✅ Estadísticas generales
- ✅ Gestión de bajas activas

## 🛠️ Tecnologías

- **Frontend:** React 18
- **Estado:** Zustand + Persist
- **Estilos:** CSS-in-JS (inline styles)
- **Iconos:** Lucide React
- **Build:** Vite
- **PWA:** vite-plugin-pwa
- **Seguridad:** bcryptjs
- **Deploy:** Netlify
- **Hosting:** HTTPS automático

## 📦 Instalación Local

```bash
# Clonar repositorio
git clone [URL_DEL_REPO]

# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build producción
npm run build

# Preview producción
npm run serve
🚀 Deploy
# Build
npm run build

# Deploy en Netlify
netlify deploy --prod
👤 Usuarios de Prueba
Admin
Email: admin@empresa.com
Password: 123456 (cambiar al primer login)
Jefe de Departamento
Email: jefe1@empresa.com
Password: 123456
Empleado
Email: empleado1@empresa.com
Password: 123456
📱 PWA - Progressive Web App
La aplicación es instalable como app nativa:
Android
Abrir en Chrome
Menú → "Agregar a pantalla de inicio"
iOS
Abrir en Safari
Compartir → "Agregar a inicio"
🎯 Funcionalidades Clave
Cálculo Automático de Festivos
Festivos nacionales (España)
Festivos autonómicos (Canarias)
Festivos locales (Lanzarote - 7 municipios)
Gestión de Bajas Médicas
Solo descuenta días festivos
Calcula automáticamente días laborables
Devolución automática al dar de alta
Sistema de Notificaciones
Notificaciones en app
Estado de solicitudes
Alertas de aprobación/rechazo
Seguridad
Contraseñas hasheadas (bcrypt)
Cambio obligatorio de contraseña inicial
Validación de fortaleza
Tokens de sesión con expiración (24h)
Roles y permisos
📊 Estructura del Proyecto
vacation-app/
├── src/
│   ├── components/      # Componentes reutilizables
│   ├── pages/          # Páginas/vistas
│   ├── stores/         # Estado global (Zustand)
│   ├── utils/          # Utilidades
│   │   ├── auth.js     # Autenticación
│   │   ├── dateUtils.js # Cálculo de festivos
│   │   └── holidays.js  # Base de datos festivos
│   ├── App.jsx         # Componente principal
│   └── main.jsx        # Entry point
├── public/             # Assets estáticos
├── dist/              # Build de producción
├── package.json       # Dependencias
├── vite.config.js     # Config Vite
└── netlify.toml       # Config Netlify
🔐 Variables de Entorno
No requiere variables de entorno para funcionar localmente.
Toda la autenticación es client-side con bcrypt.
📈 Próximas Mejoras
[ ] Exportar reportes a Excel/PDF
[ ] Notificaciones por email
[ ] Integración con Google Calendar
[ ] Modo offline completo
[ ] Tema oscuro
[ ] Multi-idioma (ES/EN)
[ ] Gráficas interactivas avanzadas
[ ] Historial de cambios (audit log)
📄 Licencia
Uso privado - Empresa
👨‍💻 Autor
Jose Manuel De La Cruz Hernandez
🆘 Soporte
Para soporte técnico, contactar a: admin@empresa.com
Desarrollado con ❤️ para el sector de Hostelería
