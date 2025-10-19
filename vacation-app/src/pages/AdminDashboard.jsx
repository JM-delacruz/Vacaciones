import { useEffect } from 'react';
import { useStore } from '../stores/useStore';

export default function AdminDashboard() {
  const users = useStore(state => state.users);
  const vacationRequests = useStore(state => state.vacationRequests);
  const sickLeaves = useStore(state => state.sickLeaves);
  const departments = useStore(state => state.departments);
  const refreshUsers = useStore(state => state.refreshUsers);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);
  const refreshSickLeaves = useStore(state => state.refreshSickLeaves);
  const refreshDepartments = useStore(state => state.refreshDepartments);

  useEffect(() => {
    refreshUsers();
    refreshVacationRequests();
    refreshSickLeaves();
    refreshDepartments();
  }, []);

  const totalUsers = users.length;
  const totalRequests = vacationRequests.length;
  const pendingRequests = vacationRequests.filter(r => r.status === 'pending').length;
  const approvedRequests = vacationRequests.filter(r => r.status === 'approved').length;
  const totalSickLeaves = sickLeaves.length;
  const activeSickLeaves = sickLeaves.filter(l => l.status === 'active').length;

  const totalDaysUsed = users.reduce((acc, u) => acc + u.vacationDaysUsed, 0);
  const totalDaysAvailable = users.reduce((acc, u) => acc + (u.vacationDaysTotal - u.vacationDaysUsed), 0);
  const averageUsage = totalUsers > 0 ? Math.round((totalDaysUsed / (totalDaysUsed + totalDaysAvailable)) * 100) : 0;

  return (<div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <button 
          onClick={() => window.location.hash = ''} 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: 'white', 
            border: 'none', 
            borderRadius: '10px', 
            marginBottom: '20px', 
            cursor: 'pointer', 
            fontWeight: 600 
          }}
        >
          ← Volver
        </button>

        <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
          <h1 style={{ fontSize: '28px', margin: '0 0 30px 0', color: '#1F2937' }}>
            📊 Dashboard Administrativo
          </h1>

          {/* ESTADÍSTICAS GENERALES */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
              borderRadius: '16px',
              padding: '25px',
              color: 'white',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '5px' }}>
                {totalUsers}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                👥 Total Usuarios
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
              borderRadius: '16px',
              padding: '25px',
              color: 'white',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '5px' }}>
                {departments.length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                🏢 Departamentos
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              borderRadius: '16px',
              padding: '25px',
              color: 'white',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '5px' }}>
                {pendingRequests}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                ⏳ Solicitudes Pendientes
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              borderRadius: '16px',
              padding: '25px',
              color: 'white',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '5px' }}>
                {approvedRequests}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                ✅ Solicitudes Aprobadas
              </div>
            </div>
          </div>

          {/* USO DE VACACIONES */}
          <div style={{ 
            backgroundColor: '#F9FAFB',
            borderRadius: '16px',
            padding: '25px',
            marginBottom: '30px'
          }}>
            <h2 style={{ fontSize: '20px', margin: '0 0 20px 0', color: '#1F2937' }}>
              📈 Uso Global de Vacaciones
            </h2>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '12px' }}>
                <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#DC2626', marginBottom: '5px' }}>
                  {totalDaysUsed}
                </div>
                <div style={{ fontSize: '13px', color: '#6B7280' }}>Días Usados</div>
              </div>

              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '12px' }}>
                <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10B981', marginBottom: '5px' }}>
                  {totalDaysAvailable}
                </div>
                <div style={{ fontSize: '13px', color: '#6B7280' }}>Días Disponibles</div>
              </div>

              <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '12px' }}>
                <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#7C3AED', marginBottom: '5px' }}>
                  {averageUsage}%
                </div>
                <div style={{ fontSize: '13px', color: '#6B7280' }}>Uso Promedio</div>
              </div>
            </div>

            {/* BARRA DE PROGRESO */}
            <div style={{ 
              width: '100%',
              height: '20px',
              backgroundColor: '#E5E7EB',
              borderRadius: '20px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${averageUsage}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #7C3AED 0%, #6D28D9 100%)',
                transition: 'width 0.5s ease'
              }}></div>
            </div>
          </div>

          {/* SOLICITUDES Y BAJAS */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}>
            <div style={{ 
              backgroundColor: '#F9FAFB',
              borderRadius: '16px',
              padding: '25px'
            }}>
              <h3 style={{ fontSize: '18px', margin: '0 0 20px 0', color: '#1F2937' }}>
                📋 Solicitudes de Vacaciones
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>Total:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#7C3AED' }}>{totalRequests}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>⏳ Pendientes:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#F59E0B' }}>{pendingRequests}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>✅ Aprobadas:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#10B981' }}>{approvedRequests}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>❌ Rechazadas:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#EF4444' }}>
                    {vacationRequests.filter(r => r.status === 'rejected').length}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ 
              backgroundColor: '#F9FAFB',
              borderRadius: '16px',
              padding: '25px'
            }}>
              <h3 style={{ fontSize: '18px', margin: '0 0 20px 0', color: '#1F2937' }}>
                🏥 Bajas Médicas
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>Total:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#7C3AED' }}>{totalSickLeaves}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>🔴 Activas:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#EF4444' }}>{activeSickLeaves}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>✅ Cerradas:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#10B981' }}>
                    {sickLeaves.filter(l => l.status === 'closed').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* DEPARTAMENTOS */}
          <div style={{ 
            backgroundColor: '#F9FAFB',
            borderRadius: '16px',
            padding: '25px'
          }}>
            <h3 style={{ fontSize: '18px', margin: '0 0 20px 0', color: '#1F2937' }}>
              🏢 Usuarios por Departamento
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '15px'
            }}>
              {departments.map(dept => {
                const deptUsers = users.filter(u => u.departmentId === dept.id);
                return (
                  <div 
                    key={dept.id}
                    style={{
                      padding: '20px',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      textAlign: 'center',
                      border: '2px solid #E5E7EB'
                    }}
                  >
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#7C3AED', marginBottom: '5px' }}>
                      {deptUsers.length}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6B7280', fontWeight: 600 }}>
                      {dept.name}
                    </div>
                  </div>
                );
              })}
              <div 
                style={{
                  padding: '20px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  textAlign: 'center',
                  border: '2px solid #E5E7EB'
                }}
              >
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#6B7280', marginBottom: '5px' }}>
                  {users.filter(u => !u.departmentId).length}
                </div>
                <div style={{ fontSize: '14px', color: '#6B7280', fontWeight: 600 }}>
                  Sin Departamento
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
