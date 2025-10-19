import { useState } from 'react';
import { Search, X, Calendar, Users, FileText, AlertCircle, TrendingUp, Building2, Lock } from 'lucide-react';

export default function GlobalSearch({ show, onClose }) {
  const [query, setQuery] = useState('');

  const pages = [
    { name: 'Solicitar Vacaciones', hash: 'vacaciones', icon: Calendar, color: '#3B82F6', keywords: 'vacaciones solicitar pedir días' },
    { name: 'Ver Historial', hash: 'historial', icon: FileText, color: '#10B981', keywords: 'historial solicitudes anteriores pasadas' },
    { name: 'Registrar Baja', hash: 'baja', icon: AlertCircle, color: '#EF4444', keywords: 'baja médica enfermedad parte' },
    { name: 'Ver Calendario', hash: 'calendario', icon: Calendar, color: '#6366F1', keywords: 'calendario festivos ver' },
    { name: 'Estadísticas', hash: 'estadisticas', icon: TrendingUp, color: '#F97316', keywords: 'estadísticas gráficos datos análisis' },
    { name: 'Cambiar Contraseña', hash: 'cambiar-password', icon: Lock, color: '#8B5CF6', keywords: 'contraseña password cambiar seguridad' },
    { name: 'Panel Administración', hash: 'admin', icon: Users, color: '#EC4899', keywords: 'admin panel aprobar rechazar gestión' },
    { name: 'Solicitar para Empleados', hash: 'vacaciones-empleados', icon: Users, color: '#E11D48', keywords: 'empleados equipo solicitar gestionar' },
    { name: 'Registrar Baja de Empleados', hash: 'baja-empleados', icon: AlertCircle, color: '#DC2626', keywords: 'baja empleados equipo registrar' },
    { name: 'Gestión de Usuarios', hash: 'usuarios', icon: Users, color: '#14B8A6', keywords: 'usuarios crear editar empleados' },
    { name: 'Departamentos', hash: 'departamentos', icon: Building2, color: '#F59E0B', keywords: 'departamentos áreas equipos' },
    { name: 'Dashboard Admin', hash: 'admin-dashboard', icon: TrendingUp, color: '#7C3AED', keywords: 'dashboard admin vista general' },
  ];

  const filteredPages = query.trim() === '' 
    ? pages 
    : pages.filter(page => 
        page.name.toLowerCase().includes(query.toLowerCase()) ||
        page.keywords.toLowerCase().includes(query.toLowerCase())
      );

  const handleNavigate = (hash) => {
    window.location.hash = hash;
    onClose();
  };

  if (!show) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '20px', zIndex: 100 }} onClick={onClose}>
      <div style={{ backgroundColor: 'white', borderRadius: '16px', maxWidth: '600px', width: '100%', marginTop: '10vh', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: '20px', borderBottom: '1px solid #E5E7EB' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9CA3AF' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar páginas..."
              autoFocus
              style={{ width: '100%', padding: '12px 44px', border: '2px solid #E5E7EB', borderRadius: '12px', fontSize: '16px' }}
            />
            <button onClick={onClose} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
              <X style={{ width: '20px', height: '20px', color: '#6B7280' }} />
            </button>
          </div>
        </div>

        <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '12px' }}>
          {filteredPages.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#6B7280', padding: '20px', margin: 0 }}>No se encontraron páginas</p>
          ) : (
            filteredPages.map(page => {
              const Icon = page.icon;
              return (
                <button
                  key={page.hash}
                  onClick={() => handleNavigate(page.hash)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', transition: 'background-color 0.2s', textAlign: 'left' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div style={{ backgroundColor: page.color + '20', padding: '10px', borderRadius: '10px' }}>
                    <Icon style={{ width: '20px', height: '20px', color: page.color }} />
                  </div>
                  <span style={{ fontSize: '15px', color: '#111827', fontWeight: 500 }}>{page.name}</span>
                </button>
              );
            })
          )}
        </div>

        <div style={{ padding: '16px', borderTop: '1px solid #E5E7EB', backgroundColor: '#F9FAFB', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
          <p style={{ fontSize: '12px', color: '#6B7280', textAlign: 'center', margin: 0 }}>
            Presiona <kbd style={{ padding: '2px 6px', backgroundColor: 'white', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '11px' }}>ESC</kbd> para cerrar
          </p>
        </div>
      </div>
    </div>
  );
}
