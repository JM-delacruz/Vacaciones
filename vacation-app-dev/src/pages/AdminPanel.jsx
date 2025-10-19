import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function AdminPanel() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const vacationRequests = useStore(state => state.vacationRequests);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);
  const refreshUsers = useStore(state => state.refreshUsers);
  const approveVacation = useStore(state => state.approveVacation);
  const rejectVacation = useStore(state => state.rejectVacation);

  const [filter, setFilter] = useState('pending');
  const [rejectionReason, setRejectionReason] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    refreshVacationRequests();
    refreshUsers();
  }, []);

  // Filtrar solicitudes según el rol
  let filteredRequests = vacationRequests;
  
  if (currentUser.role === 'manager') {
    // Managers solo ven solicitudes de usuarios de su departamento
    const departmentUserIds = users
      .filter(u => u.departmentId === currentUser.departmentId)
      .map(u => u.id || u._id);
    
    filteredRequests = vacationRequests.filter(r => 
      departmentUserIds.includes(r.userId)
    );
  }

  const pendingRequests = filteredRequests.filter(r => r.status === 'pending');
  const approvedRequests = filteredRequests.filter(r => r.status === 'approved');
  const rejectedRequests = filteredRequests.filter(r => r.status === 'rejected');

  const displayRequests = filter === 'pending' ? pendingRequests :
                          filter === 'approved' ? approvedRequests :
                          rejectedRequests;

  const handleApprove = async (requestId) => {
    if (confirm('¿Aprobar esta solicitud?')) {
      try {
        await approveVacation(requestId, currentUser.id || currentUser._id);
        await refreshVacationRequests();
        await refreshUsers();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  const handleReject = async (requestId) => {
    if (!rejectionReason.trim()) {
      alert('Debes especificar un motivo');
      return;
    }
    
    try {
      await rejectVacation(requestId, currentUser.id || currentUser._id, rejectionReason);
      await refreshVacationRequests();
      setSelectedRequest(null);
      setRejectionReason('');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <h1 style={{ fontSize: '22px', margin: '0 0 16px 0', color: '#1F2937' }}>👥 Panel Admin</h1>

        {/* FILTROS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button onClick={() => setFilter('pending')} style={{ padding: '8px 14px', backgroundColor: filter === 'pending' ? '#F59E0B' : '#F3F4F6', color: filter === 'pending' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
            ⏳ Pendientes ({pendingRequests.length})
          </button>
          <button onClick={() => setFilter('approved')} style={{ padding: '8px 14px', backgroundColor: filter === 'approved' ? '#10B981' : '#F3F4F6', color: filter === 'approved' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
            ✅ Aprobadas ({approvedRequests.length})
          </button>
          <button onClick={() => setFilter('rejected')} style={{ padding: '8px 14px', backgroundColor: filter === 'rejected' ? '#EF4444' : '#F3F4F6', color: filter === 'rejected' ? 'white' : '#6B7280', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
            ❌ Rechazadas ({rejectedRequests.length})
          </button>
        </div>

        {/* SOLICITUDES */}
        {displayRequests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6B7280' }}>
            <p style={{ fontSize: '50px', margin: '0 0 10px 0' }}>📭</p>
            <p style={{ fontSize: '15px', margin: 0 }}>No hay solicitudes</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {displayRequests.map(request => {
              const user = users.find(u => (u.id || u._id) === request.userId);
              return (
                <div 
                  key={request.id}
                  style={{
                    backgroundColor: '#F9FAFB',
                    border: '2px solid #E5E7EB',
                    borderRadius: '14px',
                    padding: '16px'
                  }}
                >
                  <div style={{ marginBottom: '12px' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 700, color: '#1F2937' }}>
                      👤 {user?.name || 'Usuario desconocido'}
                    </h3>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>
                      📧 {user?.email || 'Sin email'}
                    </p>
                    <p style={{ margin: '0', fontSize: '12px', color: '#6B7280' }}>
                      🏢 {user?.municipality || 'Sin municipio'}
                    </p>
                  </div>

                  <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '10px', marginBottom: '10px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '8px' }}>
                      <div>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#6B7280' }}>Inicio</p>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 600 }}>
                          {new Date(request.startDate).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <div>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#6B7280' }}>Fin</p>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 600 }}>
                          {new Date(request.endDate).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#EFF6FF', borderRadius: '8px' }}>
                      <span style={{ fontSize: '20px', fontWeight: 700, color: '#667eea' }}>{request.totalDays}</span>
                      <span style={{ fontSize: '12px', color: '#6B7280', marginLeft: '4px' }}>días</span>
                    </div>

                    {request.reason && (
                      <div style={{ marginTop: '8px', padding: '8px', backgroundColor: '#F3F4F6', borderRadius: '8px' }}>
                        <p style={{ margin: 0, fontSize: '12px', color: '#4B5563' }}>
                          <strong>Motivo:</strong> {request.reason}
                        </p>
                      </div>
                    )}
                  </div>

                  {filter === 'pending' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleApprove(request.id)}
                        style={{
                          flex: 1,
                          padding: '10px',
                          backgroundColor: '#10B981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        ✅ Aprobar
                      </button>
                      <button
                        onClick={() => setSelectedRequest(request.id)}
                        style={{
                          flex: 1,
                          padding: '10px',
                          backgroundColor: '#EF4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        ❌ Rechazar
                      </button>
                    </div>
                  )}

                  {selectedRequest === request.id && (
                    <div style={{ marginTop: '12px', padding: '12px', backgroundColor: '#FEE2E2', borderRadius: '10px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#991B1B' }}>
                        Motivo del rechazo:
                      </label>
                      <textarea
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        placeholder="Explica el motivo..."
                        rows="2"
                        style={{
                          width: '100%',
                          padding: '8px',
                          border: '2px solid #FCA5A5',
                          borderRadius: '8px',
                          fontSize: '13px',
                          fontFamily: 'inherit',
                          marginBottom: '8px',
                          boxSizing: 'border-box'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleReject(request.id)}
                          style={{
                            padding: '8px 14px',
                            backgroundColor: '#DC2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '12px'
                          }}
                        >
                          Confirmar
                        </button>
                        <button
                          onClick={() => {
                            setSelectedRequest(null);
                            setRejectionReason('');
                          }}
                          style={{
                            padding: '8px 14px',
                            backgroundColor: '#6B7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '12px'
                          }}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}

                  {filter === 'rejected' && request.rejectionReason && (
                    <div style={{ 
                      marginTop: '10px',
                      padding: '10px',
                      backgroundColor: '#FEE2E2',
                      borderRadius: '8px'
                    }}>
                      <p style={{ margin: 0, fontSize: '12px', color: '#991B1B' }}>
                        <strong>Motivo:</strong> {request.rejectionReason}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
