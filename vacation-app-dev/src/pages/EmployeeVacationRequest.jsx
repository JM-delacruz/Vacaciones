import { useState } from 'react';
import { useStore } from '../stores/useStore';
import { calculateBusinessDays } from '../utils/dateUtils';
import { ArrowLeft, Calendar, AlertCircle, Check, Users } from 'lucide-react';

export default function EmployeeVacationRequest() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const departments = useStore(state => state.departments);
  const addVacationRequest = useStore(state => state.addVacationRequest);
  
  const [selectedUserId, setSelectedUserId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [comments, setComments] = useState('');
  const [totalDays, setTotalDays] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!['manager', 'admin', 'superadmin'].includes(currentUser.role)) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p>Acceso denegado</p></div>;
  }

  const myDepartment = departments.find(d => d.managerId === currentUser.id);
  const myEmployees = myDepartment 
    ? users.filter(u => u.departmentId === myDepartment.id && u.id !== currentUser.id)
    : users.filter(u => u.id !== currentUser.id);

  const selectedUser = users.find(u => u.id === selectedUserId);

  const handleCalculate = () => {
    if (!selectedUserId) {
      setError('Selecciona un empleado');
      return;
    }
    if (!startDate || !endDate) {
      setError('Selecciona ambas fechas');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('La fecha de inicio debe ser anterior a la de fin');
      return;
    }
    const user = users.find(u => u.id === selectedUserId);
    const days = calculateBusinessDays(startDate, endDate, user.municipality);
    setTotalDays(days);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (totalDays === 0) {
      setError('Primero calcula los días');
      return;
    }
    
    const user = users.find(u => u.id === selectedUserId);
    const daysAvailable = user.vacationDaysTotal - user.vacationDaysUsed;
    if (totalDays > daysAvailable) {
      setError(`${user.name} solo tiene ${daysAvailable} días disponibles`);
      return;
    }

    addVacationRequest({
      userId: selectedUserId,
      startDate,
      endDate,
      totalDays,
      comments: `Solicitado por ${currentUser.name} (jefe). ${comments}`
    });

    setShowSuccess(true);
    setTimeout(() => window.location.hash = '', 2000);
  };

  if (showSuccess) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #D1FAE5, #A7F3D0)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', padding: '32px', maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <div style={{ backgroundColor: '#D1FAE5', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Check style={{ width: '40px', height: '40px', color: '#059669' }} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' }}>¡Solicitud Enviada!</h2>
          <p style={{ color: '#6B7280', margin: 0 }}>Solicitud de {totalDays} días para {selectedUser?.name} está pendiente</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #FDF4FF, #FCE7F3)' }}>
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
          <button onClick={() => window.location.hash = ''} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6B7280', background: 'none', border: 'none', fontSize: '16px', marginBottom: '8px', cursor: 'pointer', padding: '8px' }}>
            <ArrowLeft style={{ width: '16px', height: '16px' }} />Volver
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: 0 }}>Solicitar para Empleados</h1>
          <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px', margin: '4px 0 0 0' }}>Como jefe puedes solicitar vacaciones para tu equipo</p>
        </div>
      </header>

      <main style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
        <div style={{ backgroundColor: '#F3E8FF', border: '1px solid #A855F7', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
          <p style={{ fontSize: '14px', color: '#6B21A8', display: 'flex', alignItems: 'flex-start', gap: '8px', margin: 0 }}>
            <Users style={{ width: '20px', height: '20px', flexShrink: 0 }} />
            <span><strong>Nota:</strong> Esta solicitud aparecerá como solicitada por ti en nombre del empleado.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '20px' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Seleccionar Empleado</label>
            <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '16px' }} required>
              <option value="">Selecciona un empleado...</option>
              {myEmployees.map(u => (
                <option key={u.id} value={u.id}>{u.name} - {u.vacationDaysTotal - u.vacationDaysUsed} días disponibles</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Fecha de Inicio</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '16px' }} required />
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Fecha de Fin</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '16px' }} required />
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Comentarios (opcional)</label>
            <textarea value={comments} onChange={(e) => setComments(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '16px', minHeight: '80px' }} placeholder="Motivo..."/>
          </div>

          <button type="button" onClick={handleCalculate} style={{ width: '100%', backgroundColor: '#A855F7', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '16px', fontWeight: 500, border: 'none', cursor: 'pointer', marginBottom: '16px' }}>
            Calcular Días Totales
          </button>

          {totalDays > 0 && (
            <div style={{ backgroundColor: '#D1FAE5', border: '2px solid #10B981', borderRadius: '12px', padding: '16px', textAlign: 'center', marginBottom: '16px' }}>
              <Calendar style={{ width: '32px', height: '32px', color: '#059669', margin: '0 auto 8px' }} />
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#059669', margin: '0 0 4px 0' }}>{totalDays} días</p>
              <p style={{ fontSize: '14px', color: '#374151', margin: 0 }}>se solicitarán</p>
            </div>
          )}

          {error && (
            <div style={{ backgroundColor: '#FEE2E2', border: '1px solid #EF4444', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
              <AlertCircle style={{ width: '20px', height: '20px', color: '#DC2626', flexShrink: 0 }} />
              <p style={{ fontSize: '14px', color: '#DC2626', margin: 0 }}>{error}</p>
            </div>
          )}

          <button type="submit" disabled={totalDays === 0} style={{ width: '100%', padding: '16px', borderRadius: '12px', fontSize: '16px', fontWeight: 'bold', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: 'none', cursor: totalDays > 0 ? 'pointer' : 'not-allowed', background: totalDays > 0 ? 'linear-gradient(to right, #EC4899, #E11D48)' : '#D1D5DB', color: totalDays > 0 ? 'white' : '#6B7280' }}>
            Enviar Solicitud
          </button>
        </form>
      </main>
    </div>
  );
}
