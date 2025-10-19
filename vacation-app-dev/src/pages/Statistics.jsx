import { useEffect } from 'react';
import { useStore } from '../stores/useStore';

export default function Statistics() {
  const currentUser = useStore(state => state.currentUser);
  const vacationRequests = useStore(state => state.vacationRequests);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);

  useEffect(() => {
    refreshVacationRequests();
  }, []);

  const myRequests = vacationRequests.filter(r => r.userId === currentUser.id);
  const myApproved = myRequests.filter(r => r.status === 'approved').length;
  const myPending = myRequests.filter(r => r.status === 'pending').length;
  const myRejected = myRequests.filter(r => r.status === 'rejected').length;
  
  const totalDaysRequested = myRequests.reduce((acc, r) => acc + r.totalDays, 0);
  const approvedDays = myRequests.filter(r => r.status === 'approved').reduce((acc, r) => acc + r.totalDays, 0);

  const daysAvailable = currentUser.vacationDaysTotal - currentUser.vacationDaysUsed;
  const usagePercentage = Math.round((currentUser.vacationDaysUsed / currentUser.vacationDaysTotal) * 100);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <h1 style={{ fontSize: '22px', margin: '0 0 20px 0', color: '#1F2937' }}>📊 Estadísticas</h1>

        {/* PRINCIPALES */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '14px',
            padding: '16px',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
              {daysAvailable}
            </div>
            <div style={{ fontSize: '11px', opacity: 0.9 }}>Disponibles</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            borderRadius: '14px',
            padding: '16px',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
              {currentUser.vacationDaysUsed}
            </div>
            <div style={{ fontSize: '11px', opacity: 0.9 }}>Usados</div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            borderRadius: '14px',
            padding: '16px',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
              {usagePercentage}%
            </div>
            <div style={{ fontSize: '11px', opacity: 0.9 }}>Uso</div>
          </div>
        </div>

        {/* PROGRESO */}
        <div style={{ 
          backgroundColor: '#F9FAFB',
          borderRadius: '14px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 12px 0', color: '#1F2937' }}>Uso de Vacaciones</h2>
          <div style={{ width: '100%', height: '12px', backgroundColor: '#E5E7EB', borderRadius: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${usagePercentage}%`, height: '100%', background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', borderRadius: '20px' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: '#6B7280' }}>
            <span>{currentUser.vacationDaysUsed} usados</span>
            <span>{daysAvailable} disponibles</span>
          </div>
        </div>

        {/* SOLICITUDES */}
        <div style={{ 
          backgroundColor: '#F9FAFB',
          borderRadius: '14px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 14px 0', color: '#1F2937' }}>Solicitudes</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '12px', backgroundColor: 'white', borderRadius: '10px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea', marginBottom: '4px' }}>
                {myRequests.length}
              </div>
              <div style={{ fontSize: '11px', color: '#6B7280' }}>Total</div>
            </div>

            <div style={{ textAlign: 'center', padding: '12px', backgroundColor: 'white', borderRadius: '10px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10B981', marginBottom: '4px' }}>
                {myApproved}
              </div>
              <div style={{ fontSize: '11px', color: '#6B7280' }}>Aprobadas</div>
            </div>

            <div style={{ textAlign: 'center', padding: '12px', backgroundColor: 'white', borderRadius: '10px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#F59E0B', marginBottom: '4px' }}>
                {myPending}
              </div>
              <div style={{ fontSize: '11px', color: '#6B7280' }}>Pendientes</div>
            </div>

            <div style={{ textAlign: 'center', padding: '12px', backgroundColor: 'white', borderRadius: '10px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#EF4444', marginBottom: '4px' }}>
                {myRejected}
              </div>
              <div style={{ fontSize: '11px', color: '#6B7280' }}>Rechazadas</div>
            </div>
          </div>
        </div>

        {/* DÍAS SOLICITADOS */}
        <div style={{ 
          backgroundColor: '#F9FAFB',
          borderRadius: '14px',
          padding: '16px'
        }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 12px 0', color: '#1F2937' }}>Días Solicitados</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ padding: '14px', backgroundColor: 'white', borderRadius: '10px', borderLeft: '3px solid #667eea' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Total</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
                {totalDaysRequested}
              </div>
            </div>

            <div style={{ padding: '14px', backgroundColor: 'white', borderRadius: '10px', borderLeft: '3px solid #10B981' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Aprobados</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10B981' }}>
                {approvedDays}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
