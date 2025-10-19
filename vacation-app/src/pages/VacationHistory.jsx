import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function VacationHistory() {
  const currentUser = useStore(state => state.currentUser);
  const vacationRequests = useStore(state => state.vacationRequests);
  const sickLeaves = useStore(state => state.sickLeaves);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);
  const refreshSickLeaves = useStore(state => state.refreshSickLeaves);
  const deleteVacationRequest = useStore(state => state.deleteVacationRequest);

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    refreshVacationRequests();
    refreshSickLeaves();
  }, []);

  const myVacationRequests = vacationRequests.filter(r => r.userId === currentUser.id);
  const mySickLeaves = sickLeaves.filter(l => l.userId === currentUser.id);

  const filteredRequests = filter === 'all' 
    ? myVacationRequests 
    : myVacationRequests.filter(r => r.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#F59E0B';
      case 'approved': return '#10B981';
      case 'rejected': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return '⏳ Pendiente';
      case 'approved': return '✅ Aprobada';
      case 'rejected': return '❌ Rechazada';
      default: return status;
    }
  };

  const handleDelete = async (requestId) => {
    if (confirm('¿Eliminar esta solicitud?')) {
      try {
        await deleteVacationRequest(requestId);
        await refreshVacationRequests();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)', marginBottom: '12px' }}>
        <h1 style={{ fontSize: '22px', margin: '0 0 16px 0', color: '#1F2937' }}>📋 Historial</h1>

        {/* FILTROS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button onClick={() => setFilter('all')} style={{ padding: '6px 12px', backgroundColor: filter === 'all' ? '#667eea' : '#F3F4F6', color: filter === 'all' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}>
            Todas ({myVacationRequests.length})
          </button>
          <button onClick={() => setFilter('pending')} style={{ padding: '6px 12px', backgroundColor: filter === 'pending' ? '#F59E0B' : '#F3F4F6', color: filter === 'pending' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}>
            Pendientes ({myVacationRequests.filter(r => r.status === 'pending').length})
          </button>
          <button onClick={() => setFilter('approved')} style={{ padding: '6px 12px', backgroundColor: filter === 'approved' ? '#10B981' : '#F3F4F6', color: filter === 'approved' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}>
            Aprobadas ({myVacationRequests.filter(r => r.status === 'approved').length})
          </button>
          <button onClick={() => setFilter('rejected')} style={{ padding: '6px 12px', backgroundColor: filter === 'rejected' ? '#EF4444' : '#F3F4F6', color: filter === 'rejected' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '12px' }}>
            Rechazadas ({myVacationRequests.filter(r => r.status === 'rejected').length})
          </button>
        </div>

        {/* LISTA */}
        {filteredRequests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 20px', color: '#6B7280' }}>
            <p style={{ fontSize: '40px', margin: '0 0 10px 0' }}>📭</p>
            <p style={{ fontSize: '14px', margin: 0 }}>No hay solicitudes</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredRequests.map(request => (
              <div 
                key={request.id}
                style={{
                  backgroundColor: '#F9FAFB',
                  border: `2px solid ${getStatusColor(request.status)}`,
                  borderRadius: '12px',
                  padding: '14px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: 700 }}>
                      📅 {new Date(request.startDate).toLocaleDateString('es-ES')} - {new Date(request.endDate).toLocaleDateString('es-ES')}
                    </h3>
                    <p style={{ margin: '0', fontSize: '14px', fontWeight: 600, color: '#667eea' }}>
                      {request.totalDays} días
                    </p>
                  </div>
                  <span style={{
                    padding: '4px 10px',
                    backgroundColor: getStatusColor(request.status),
                    color: 'white',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 600
                  }}>
                    {getStatusText(request.status)}
                  </span>
                </div>

                {request.reason && (
                  <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#6B7280', fontStyle: 'italic' }}>
                    💬 {request.reason}
                  </p>
                )}

                {request.status === 'rejected' && request.rejectionReason && (
                  <div style={{ backgroundColor: '#FEE2E2', padding: '8px', borderRadius: '8px', marginTop: '8px' }}>
                    <p style={{ margin: 0, fontSize: '12px', color: '#DC2626' }}>
                      <strong>Rechazo:</strong> {request.rejectionReason}
                    </p>
                  </div>
                )}

                {request.status === 'pending' && (
                  <button
                    onClick={() => handleDelete(request.id)}
                    style={{
                      marginTop: '8px',
                      padding: '6px 12px',
                      backgroundColor: '#EF4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: 600
                    }}
                  >
                    🗑️ Eliminar
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BAJAS */}
      {mySickLeaves.length > 0 && (
        <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
          <h2 style={{ fontSize: '20px', margin: '0 0 14px 0', color: '#1F2937' }}>🏥 Bajas Médicas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mySickLeaves.map(leave => (
              <div 
                key={leave.id}
                style={{
                  backgroundColor: '#F9FAFB',
                  border: '2px solid #f5576c',
                  borderRadius: '12px',
                  padding: '14px'
                }}
              >
                <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700 }}>
                  {leave.type === 'medical' ? '🏥 Baja Médica' :
                   leave.type === 'accident' ? '🚑 Accidente' :
                   leave.type === 'surgery' ? '⚕️ Cirugía' : '👶 Maternidad/Paternidad'}
                </h3>
                <p style={{ margin: '0 0 4px 0', fontSize: '13px' }}>
                  📅 {new Date(leave.startDate).toLocaleDateString('es-ES')} - {new Date(leave.endDate).toLocaleDateString('es-ES')}
                </p>
                <p style={{ margin: '0', fontSize: '13px', fontWeight: 600, color: '#f5576c' }}>
                  {leave.totalDaysDeducted} días descontados
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
