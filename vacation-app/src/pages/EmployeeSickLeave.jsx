import { useState } from 'react';
import { useStore } from '../stores/useStore';
import { calculateHolidaysDuringLeave, calculateTotalDaysWithHolidays, calculateDaysToDeduct } from '../utils/dateUtils';
import { ArrowLeft, AlertCircle, Check, Calendar, Upload, X, Users } from 'lucide-react';

export default function EmployeeSickLeave() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const departments = useStore(state => state.departments);
  const addSickLeave = useStore(state => state.addSickLeave);
  const updateUser = useStore(state => state.updateUser);
  
  const [selectedUserId, setSelectedUserId] = useState('');
  const [type, setType] = useState('enfermedad');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [holidaysInRange, setHolidaysInRange] = useState([]);
  const [totalDays, setTotalDays] = useState(0);
  const [daysToDeduct, setDaysToDeduct] = useState(0);
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState('');

  if (!['manager', 'admin', 'superadmin'].includes(currentUser.role)) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
        <p style={{ fontSize: '18px' }}>Acceso denegado</p>
      </div>
    );
  }

  const myDepartment = departments.find(d => d.managerId === currentUser.id);
  const myEmployees = myDepartment 
    ? users.filter(u => u.departmentId === myDepartment.id && u.id !== currentUser.id)
    : users.filter(u => u.id !== currentUser.id);

  const selectedUser = users.find(u => u.id === selectedUserId);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setFilePreview(reader.result);
      reader.readAsDataURL(selectedFile);
    } else {
      alert('Solo se permiten imágenes');
    }
  };

  const handleCalculate = () => {
    if (!selectedUserId) {
      setError('Selecciona un empleado');
      return;
    }
    if (!startDate || !endDate) {
      setError('Debes seleccionar ambas fechas');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('La fecha de inicio debe ser anterior a la fecha de fin');
      return;
    }

    const user = users.find(u => u.id === selectedUserId);
    const holidays = calculateHolidaysDuringLeave(startDate, endDate, user.municipality);
    const total = calculateTotalDaysWithHolidays(startDate, endDate, user.municipality);
    const toDeduct = calculateDaysToDeduct(startDate, endDate, user.municipality);
    
    setHolidaysInRange(holidays);
    setTotalDays(total);
    setDaysToDeduct(toDeduct);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedUserId) {
      setError('Selecciona un empleado');
      return;
    }

    const user = users.find(u => u.id === selectedUserId);
    
    addSickLeave({
      userId: selectedUserId,
      type,
      startDate,
      endDate,
      holidaysDuringLeave: holidaysInRange,
      totalDaysDeducted: daysToDeduct,
      document: filePreview,
      registeredBy: currentUser.id,
      registeredByName: currentUser.name
    });

    updateUser(selectedUserId, {
      vacationDaysUsed: user.vacationDaysUsed + daysToDeduct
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
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' }}>¡Baja Registrada!</h2>
          <p style={{ color: '#6B7280', marginBottom: '8px', margin: '0 0 8px 0' }}>Baja de {totalDays} días para {selectedUser?.name}</p>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#DC2626', margin: 0 }}>
            Se han descontado {daysToDeduct} día{daysToDeduct !== 1 ? 's' : ''} (festivos)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #FEE2E2, #FECACA)' }}>
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
          <button onClick={() => window.location.hash = ''} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6B7280', background: 'none', border: 'none', fontSize: '16px', marginBottom: '8px', cursor: 'pointer', padding: '8px' }}>
            <ArrowLeft style={{ width: '16px', height: '16px' }} />Volver
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Registrar Baja para Empleados</h1>
          <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px', margin: '4px 0 0 0' }}>Como {currentUser.role === 'manager' ? 'jefe' : 'admin'} puedes registrar bajas para tu equipo</p>
        </div>
      </header>

      <main style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
        <div style={{ backgroundColor: '#FEE2E2', border: '2px solid #EF4444', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
          <p style={{ fontSize: '14px', color: '#991B1B', display: 'flex', alignItems: 'flex-start', gap: '8px', margin: 0 }}>
            <Users style={{ width: '20px', height: '20px', flexShrink: 0 }} />
            <span><strong>Importante:</strong> Solo se descuentan los días FESTIVOS coincidentes durante la baja.</span>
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
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Tipo de Baja</label>
            <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '16px' }}>
              <option value="enfermedad">Enfermedad Común</option>
              <option value="accidente_laboral">Accidente Laboral</option>
              <option value="accidente_no_laboral">Accidente No Laboral</option>
              <option value="maternidad">Maternidad/Paternidad</option>
              <option value="otras">Otras</option>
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
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>Adjuntar Parte Médico (opcional)</label>
            <input type="file" accept="image/*" onChange={handleFileChange} style={{ width: '100%', padding: '12px', border: '1px solid #D1D5DB', borderRadius: '12px', fontSize: '14px' }} />
            {filePreview && (
              <div style={{ marginTop: '12px', position: 'relative' }}>
                <img src={filePreview} alt="Preview" style={{ width: '100%', height: '192px', objectFit: 'cover', borderRadius: '12px' }} />
                <button type="button" onClick={() => { setFile(null); setFilePreview(''); }} style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: '#EF4444', color: 'white', padding: '8px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}>
                  <X style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            )}
          </div>

          <button type="button" onClick={handleCalculate} style={{ width: '100%', backgroundColor: '#EF4444', color: 'white', padding: '12px', borderRadius: '12px', fontSize: '16px', fontWeight: 500, border: 'none', cursor: 'pointer', marginBottom: '16px' }}>
            Calcular Días a Descontar
          </button>

          {totalDays > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <div style={{ backgroundColor: '#DBEAFE', border: '2px solid #3B82F6', borderRadius: '12px', padding: '16px', textAlign: 'center', marginBottom: '12px' }}>
                <p style={{ fontSize: '14px', color: '#374151', marginBottom: '8px', margin: '0 0 8px 0' }}>Duración total de la baja</p>
                <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2563EB', margin: 0 }}>{totalDays} días</p>
              </div>

              <div style={{ backgroundColor: '#FEE2E2', border: '2px solid #EF4444', borderRadius: '12px', padding: '16px' }}>
                <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                  <p style={{ fontSize: '14px', color: '#374151', marginBottom: '4px', margin: '0 0 4px 0' }}>Días que se descontarán</p>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#DC2626', margin: '0 0 4px 0' }}>{daysToDeduct} día{daysToDeduct !== 1 ? 's' : ''}</p>
                  <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>(Solo festivos)</p>
                </div>

                {holidaysInRange.length > 0 ? (
                  <div style={{ borderTop: '1px solid #FCA5A5', paddingTop: '12px' }}>
                    <p style={{ fontWeight: 'bold', color: '#991B1B', marginBottom: '8px', fontSize: '14px', margin: '0 0 8px 0' }}>🎉 Festivos durante la baja:</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {holidaysInRange.map((h, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'white', borderRadius: '8px', padding: '8px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 600, color: '#DC2626' }}>{h.formattedDate}</span>
                          <span style={{ fontSize: '12px', color: '#6B7280' }}>{h.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p style={{ textAlign: 'center', fontSize: '14px', color: '#059669', fontWeight: 600, margin: 0 }}>✅ No hay festivos - NO se descontarán días</p>
                )}
              </div>
            </div>
          )}

          {error && (
            <div style={{ backgroundColor: '#FEE2E2', border: '1px solid #EF4444', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
              <AlertCircle style={{ width: '20px', height: '20px', color: '#DC2626', flexShrink: 0 }} />
              <p style={{ fontSize: '14px', color: '#DC2626', margin: 0 }}>{error}</p>
            </div>
          )}

          <button type="submit" disabled={totalDays === 0} style={{ width: '100%', padding: '16px', borderRadius: '12px', fontSize: '16px', fontWeight: 'bold', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: 'none', cursor: totalDays > 0 ? 'pointer' : 'not-allowed', background: totalDays > 0 ? 'linear-gradient(to right, #EF4444, #DC2626)' : '#D1D5DB', color: totalDays > 0 ? 'white' : '#6B7280' }}>
            Registrar Baja
          </button>
        </form>
      </main>
    </div>
  );
}
