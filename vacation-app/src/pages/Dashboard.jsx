import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function Dashboard() {
  const currentUser = useStore(state => state.currentUser);
  const logout = useStore(state => state.logout);
  const refreshUsers = useStore(state => state.refreshUsers);
  const users = useStore(state => state.users);
  const properties = useStore(state => state.properties);
  const refreshProperties = useStore(state => state.refreshProperties);
  const vacationRequests = useStore(state => state.vacationRequests);
  const sickLeaves = useStore(state => state.sickLeaves);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);
  const refreshSickLeaves = useStore(state => state.refreshSickLeaves);

  const [showAvailableModal, setShowAvailableModal] = useState(false);
  const [showUsedModal, setShowUsedModal] = useState(false);

  const isManagerOrAdmin = ['manager', 'admin', 'superadmin'].includes(currentUser?.role);

  useEffect(() => {
    refreshUsers();
    refreshProperties();
    refreshVacationRequests();
    refreshSickLeaves();
  }, []);

  // Obtener el usuario actualizado desde el store
  const updatedUser = users.find(u => (u.id || u._id) === (currentUser?.id || currentUser?._id)) || currentUser;

  const availableDays = updatedUser.vacationDaysTotal - updatedUser.vacationDaysUsed;
  const usedDays = updatedUser.vacationDaysUsed;
  const usagePercentage = Math.round((usedDays / updatedUser.vacationDaysTotal) * 100);

  // Calcular días usados en vacaciones aprobadas
  const approvedVacations = vacationRequests.filter(
    req => req.userId === (currentUser.id || currentUser._id) && req.status === 'approved'
  );
  const vacationDaysUsed = approvedVacations.reduce((sum, req) => sum + req.totalDays, 0);

  // Calcular días descontados por bajas (solo para managers/admins)
  const userSickLeaves = sickLeaves.filter(
    leave => leave.userId === (currentUser.id || currentUser._id)
  );
  const sickLeaveDaysDeducted = userSickLeaves.reduce((sum, leave) => sum + (leave.totalDaysDeducted || 0), 0);

  // Obtener propiedad del usuario
  const userProperty = properties.find(p => (p.id || p._id) === updatedUser.propertyId);

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'white', margin: '0 0 4px 0' }}>Dashboard</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: 0 }}>
            {updatedUser.name}
            {userProperty && ` • ${userProperty.name}`}
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: '#EF4444',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Salir
        </button>
      </div>

      {/* DÍAS DISPONIBLES Y USADOS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '20px' }}>
        <div
          onClick={() => setShowAvailableModal(true)}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
            Disponibles
          </p>
          <p style={{ margin: 0, fontSize: '36px', fontWeight: 700, color: 'white' }}>
            {availableDays}
          </p>
        </div>

        <div
          onClick={() => setShowUsedModal(true)}
          style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
            Usados
          </p>
          <p style={{ margin: 0, fontSize: '36px', fontWeight: 700, color: 'white' }}>
            {usedDays}
          </p>
        </div>
      </div>

      {/* BARRA DE USO */}
      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', marginBottom: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>Uso</span>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#667eea' }}>{usagePercentage}%</span>
        </div>
        <div style={{ width: '100%', height: '12px', backgroundColor: '#E5E7EB', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: `${usagePercentage}%`, height: '100%', background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', transition: 'width 0.5s' }}></div>
        </div>
      </div>

      {/* ACCIONES RÁPIDAS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '20px' }}>
        <button
          onClick={() => window.location.hash = 'solicitar-vacaciones'}
          style={{
            backgroundColor: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '20px',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📅</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#667eea' }}>Vacaciones</div>
        </button>

        {!isManagerOrAdmin && (
          <button
            onClick={() => alert('Solo managers y administradores pueden registrar bajas médicas')}
            style={{
              backgroundColor: 'white',
              border: 'none',
              borderRadius: '20px',
              padding: '20px',
              cursor: 'not-allowed',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              textAlign: 'center',
              opacity: 0.6
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏥</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#f5576c' }}>Baja</div>
          </button>
        )}

        {isManagerOrAdmin && (
          <button
            onClick={() => window.location.hash = 'baja-medica'}
            style={{
              backgroundColor: 'white',
              border: 'none',
              borderRadius: '20px',
              padding: '20px',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏥</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#f5576c' }}>Baja</div>
          </button>
        )}

        <button
          onClick={() => window.location.hash = 'historial'}
          style={{
            backgroundColor: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '20px',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#10B981' }}>Historial</div>
        </button>

        <button
          onClick={() => window.location.hash = 'calendario'}
          style={{
            backgroundColor: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '20px',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📆</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#8B5CF6' }}>Calendario</div>
        </button>
      </div>

      {/* CAMBIAR CONTRASEÑA */}
      <button
        onClick={() => window.location.hash = 'cambiar-password'}
        style={{
          width: '100%',
          backgroundColor: 'white',
          border: 'none',
          borderRadius: '20px',
          padding: '16px',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '20px'
        }}
      >
        <span style={{ fontSize: '20px' }}>🔒</span>
        <span style={{ fontSize: '15px', fontWeight: 600, color: '#667eea' }}>Cambiar Contraseña</span>
      </button>

      {/* PANEL DE ADMIN */}
      {isManagerOrAdmin && (
        <div style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 16px 0', color: '#1F2937' }}>Admin</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <button
              onClick={() => window.location.hash = 'admin'}
              style={{
                backgroundColor: '#667eea',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600
              }}
            >
              👥 Panel
            </button>

            <button
              onClick={() => window.location.hash = 'usuarios'}
              style={{
                backgroundColor: '#3B82F6',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600
              }}
            >
              👤 Usuarios
            </button>

            <button
              onClick={() => window.location.hash = 'departamentos'}
              style={{
                backgroundColor: '#10B981',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600
              }}
            >
              🏢 Deptos
            </button>

            {currentUser.role === 'superadmin' && (
              <>
                <button
                  onClick={() => window.location.hash = 'propiedades'}
                  style={{
                    backgroundColor: '#F59E0B',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '16px',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 600
                  }}
                >
                  🏨 Hoteles
                </button>

                <button
                  onClick={() => window.location.hash = 'posiciones'}
                  style={{
                    backgroundColor: '#EC4899',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '16px',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 600
                  }}
                >
                  💼 Posiciones
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* MODAL DÍAS DISPONIBLES */}
      {showAvailableModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '24px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <h2 style={{ fontSize: '20px', margin: '0 0 16px 0', color: '#1F2937' }}>
              📅 Días Disponibles
            </h2>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: '#6B7280' }}>Total asignado:</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#667eea' }}>
                  {updatedUser.vacationDaysTotal} días
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: '#6B7280' }}>Usados:</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#EF4444' }}>
                  {usedDays} días
                </span>
              </div>
              <div style={{ height: '1px', backgroundColor: '#E5E7EB', margin: '12px 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>Disponibles:</span>
                <span style={{ fontSize: '20px', fontWeight: 700, color: '#10B981' }}>
                  {availableDays} días
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowAvailableModal(false);
                window.location.hash = 'solicitar-vacaciones';
              }}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                marginBottom: '8px'
              }}
            >
              Solicitar Vacaciones
            </button>

            <button
              onClick={() => setShowAvailableModal(false)}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#6B7280',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL DÍAS USADOS */}
      {showUsedModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '24px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <h2 style={{ fontSize: '20px', margin: '0 0 16px 0', color: '#1F2937' }}>
              📊 Días Usados
            </h2>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: '#6B7280' }}>🏖️ Vacaciones:</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#667eea' }}>
                  {vacationDaysUsed} días
                </span>
              </div>

              {isManagerOrAdmin && sickLeaveDaysDeducted > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>🏥 Bajas (festivos):</span>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: '#F59E0B' }}>
                    {sickLeaveDaysDeducted.toFixed(2)} días
                  </span>
                </div>
              )}

              <div style={{ height: '1px', backgroundColor: '#E5E7EB', margin: '12px 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#1F2937' }}>Total usados:</span>
                <span style={{ fontSize: '20px', fontWeight: 700, color: '#EF4444' }}>
                  {usedDays} días
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowUsedModal(false)}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#6B7280',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
