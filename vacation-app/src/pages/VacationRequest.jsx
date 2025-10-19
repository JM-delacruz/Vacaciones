import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function VacationRequest() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const refreshUsers = useStore(state => state.refreshUsers);
  const addVacationRequest = useStore(state => state.addVacationRequest);
  
  const [selectedUserId, setSelectedUserId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [totalDays, setTotalDays] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isManagerOrAdmin = ['manager', 'admin', 'superadmin'].includes(currentUser?.role);

  const FESTIVOS_2025 = [
    '2025-01-01', '2025-01-06', '2025-04-18', '2025-04-21',
    '2025-05-01', '2025-05-30', '2025-08-15', '2025-10-12',
    '2025-11-01', '2025-12-06', '2025-12-08', '2025-12-25'
  ];

  useEffect(() => {
    if (isManagerOrAdmin) {
      refreshUsers();
    }
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      if (end < start) {
        setError('La fecha de fin debe ser posterior a la de inicio');
        setTotalDays(0);
        return;
      }

      let days = 0;
      const current = new Date(start);
      
      while (current <= end) {
        const dayOfWeek = current.getDay();
        const dateStr = current.toISOString().split('T')[0];
        
        if (dayOfWeek !== 0 && dayOfWeek !== 6 && !FESTIVOS_2025.includes(dateStr)) {
          days++;
        }
        
        current.setDate(current.getDate() + 1);
      }

      setTotalDays(days);
      setError('');
    }
  }, [startDate, endDate]);

  const getTargetUser = () => {
    if (!isManagerOrAdmin) return currentUser;
    if (!selectedUserId) return null;
    return users.find(u => (u.id || u._id) === selectedUserId);
  };

  const targetUser = getTargetUser();
  const availableDays = targetUser ? (targetUser.vacationDaysTotal - targetUser.vacationDaysUsed) : 0;

  // Filtrar usuarios que el manager/admin puede gestionar
  const manageableUsers = users.filter(user => {
    if (currentUser.role === 'superadmin') return true;
    if (currentUser.role === 'admin') return user.role !== 'superadmin';
    if (currentUser.role === 'manager') {
      return user.departmentId === currentUser.departmentId && user.role === 'employee';
    }
    return false;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const finalUser = isManagerOrAdmin ? targetUser : currentUser;

    if (!finalUser) {
      setError('Debes seleccionar un usuario');
      return;
    }

    if (totalDays === 0) {
      setError('Debes seleccionar al menos un día laborable');
      return;
    }

    if (totalDays > availableDays) {
      setError(`No hay suficientes días disponibles. Disponibles: ${availableDays}`);
      return;
    }

    try {
      await addVacationRequest({
        userId: finalUser.id || finalUser._id,
        userName: finalUser.name,
        userEmail: finalUser.email,
        startDate,
        endDate,
        totalDays,
        reason,
        requestedBy: currentUser.id || currentUser._id,
        requestedByName: currentUser.name
      });

      setSuccess(`¡Solicitud enviada correctamente para ${finalUser.name}!`);
      
      setTimeout(() => {
        window.location.hash = '';
        window.location.reload();
      }, 2000);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>📅</div>
          <h1 style={{ fontSize: '24px', margin: '0 0 8px 0', color: '#1F2937' }}>Solicitar Vacaciones</h1>
          {targetUser && (
            <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
              <strong>{targetUser.name}</strong> tiene <strong style={{ color: '#667eea' }}>{availableDays} días disponibles</strong>
            </p>
          )}
        </div>

        {error && (
          <div style={{ backgroundColor: '#FEE2E2', borderRadius: '12px', padding: '12px', marginBottom: '16px' }}>
            <p style={{ color: '#DC2626', margin: 0, fontSize: '13px' }}>❌ {error}</p>
          </div>
        )}

        {success && (
          <div style={{ backgroundColor: '#D1FAE5', borderRadius: '12px', padding: '12px', marginBottom: '16px' }}>
            <p style={{ color: '#059669', margin: 0, fontSize: '13px' }}>✅ {success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isManagerOrAdmin && (
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
                Seleccionar Empleado
              </label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '2px solid #E5E7EB',
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              >
                <option value="">-- Selecciona un empleado --</option>
                {manageableUsers.map(user => (
                  <option key={user.id || user._id} value={user.id || user._id}>
                    {user.name} - {user.email}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
              Fecha de Inicio
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #E5E7EB',
                borderRadius: '10px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
              Fecha de Fin
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #E5E7EB',
                borderRadius: '10px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {totalDays > 0 && (
            <div style={{ 
              backgroundColor: '#EFF6FF', 
              borderRadius: '12px', 
              padding: '14px', 
              marginBottom: '16px',
              textAlign: 'center'
            }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#1E40AF', fontWeight: 600 }}>
                Días laborables a solicitar:
              </p>
              <p style={{ margin: 0, fontSize: '28px', fontWeight: 700, color: '#667eea' }}>
                {totalDays}
              </p>
            </div>
          )}

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
              Motivo (opcional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej: Vacaciones familiares, viaje, etc."
              rows="3"
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #E5E7EB',
                borderRadius: '10px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                resize: 'vertical'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={totalDays === 0 || (isManagerOrAdmin && !selectedUserId)}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: (totalDays === 0 || (isManagerOrAdmin && !selectedUserId)) ? '#9CA3AF' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: (totalDays === 0 || (isManagerOrAdmin && !selectedUserId)) ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
          >
            Enviar Solicitud
          </button>
        </form>
      </div>
    </div>
  );
}
