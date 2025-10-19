import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function VacationCalendar() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const vacationRequests = useStore(state => state.vacationRequests);
  const sickLeaves = useStore(state => state.sickLeaves);
  const refreshUsers = useStore(state => state.refreshUsers);
  const refreshVacationRequests = useStore(state => state.refreshVacationRequests);
  const refreshSickLeaves = useStore(state => state.refreshSickLeaves);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const isManagerOrAdmin = ['manager', 'admin', 'superadmin'].includes(currentUser?.role);

  const FESTIVOS_2025 = [
    { date: '2025-01-01', name: 'Año Nuevo' },
    { date: '2025-01-06', name: 'Reyes' },
    { date: '2025-03-19', name: 'San José' },
    { date: '2025-04-18', name: 'Viernes Santo' },
    { date: '2025-04-21', name: 'Lunes de Pascua' },
    { date: '2025-05-01', name: 'Día del Trabajo' },
    { date: '2025-05-30', name: 'Corpus Christi' },
    { date: '2025-08-15', name: 'Asunción' },
    { date: '2025-10-12', name: 'Fiesta Nacional' },
    { date: '2025-11-01', name: 'Todos los Santos' },
    { date: '2025-12-06', name: 'Constitución' },
    { date: '2025-12-08', name: 'Inmaculada' },
    { date: '2025-12-25', name: 'Navidad' },
    { date: '2025-12-26', name: 'San Esteban' }
  ];

  useEffect(() => {
    refreshVacationRequests();
    refreshSickLeaves();
    if (isManagerOrAdmin) {
      refreshUsers();
    }
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const changeMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const isDateInRange = (date, start, end) => {
    const d = new Date(date);
    const s = new Date(start);
    const e = new Date(end);
    return d >= s && d <= e;
  };

  const getManageableUsers = () => {
    if (!isManagerOrAdmin) return [];
    
    return users.filter(user => {
      if (currentUser.role === 'superadmin') return true;
      if (currentUser.role === 'admin') return user.role !== 'superadmin';
      if (currentUser.role === 'manager') {
        return user.departmentId === currentUser.departmentId && user.role === 'employee';
      }
      return false;
    });
  };

  const getVacationsForDate = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    if (!isManagerOrAdmin) {
      // EMPLEADOS: Solo ven sus propias vacaciones
      const myVacations = vacationRequests.filter(req => 
        req.status === 'approved' &&
        (req.userId === (currentUser.id || currentUser._id)) &&
        isDateInRange(dateStr, req.startDate, req.endDate)
      );

      const mySickLeaves = sickLeaves.filter(leave => 
        (leave.userId === (currentUser.id || currentUser._id)) &&
        isDateInRange(dateStr, leave.startDate, leave.endDate)
      );

      return {
        vacations: myVacations,
        sickLeaves: mySickLeaves,
        total: myVacations.length + mySickLeaves.length,
        users: []
      };
    }

    // MANAGERS/ADMINS: Ven vacaciones de su equipo
    const manageableUserIds = getManageableUsers().map(u => u.id || u._id);

    const teamVacations = vacationRequests.filter(req => 
      req.status === 'approved' &&
      manageableUserIds.includes(req.userId) &&
      isDateInRange(dateStr, req.startDate, req.endDate)
    );

    const teamSickLeaves = sickLeaves.filter(leave => 
      manageableUserIds.includes(leave.userId) &&
      isDateInRange(dateStr, leave.startDate, leave.endDate)
    );

    // Obtener usuarios únicos en vacaciones ese día
    const usersOnVacation = [];
    
    teamVacations.forEach(req => {
      const user = users.find(u => (u.id || u._id) === req.userId);
      if (user && !usersOnVacation.find(u => (u.id || u._id) === req.userId)) {
        usersOnVacation.push({
          ...user,
          type: 'vacation',
          startDate: req.startDate,
          endDate: req.endDate,
          reason: req.reason
        });
      }
    });

    teamSickLeaves.forEach(leave => {
      const user = users.find(u => (u.id || u._id) === leave.userId);
      if (user && !usersOnVacation.find(u => (u.id || u._id) === leave.userId)) {
        usersOnVacation.push({
          ...user,
          type: 'sick',
          startDate: leave.startDate,
          endDate: leave.endDate,
          reason: leave.reason
        });
      }
    });

    return {
      vacations: teamVacations,
      sickLeaves: teamSickLeaves,
      total: usersOnVacation.length,
      users: usersOnVacation
    };
  };

  const isFestivo = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return FESTIVOS_2025.find(f => f.date === dateStr);
  };

  const renderCalendar = () => {
    const days = [];
    
    // Días vacíos del mes anterior
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} style={{ padding: '8px' }}></div>);
    }

    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
      const dateData = getVacationsForDate(day);
      const festivo = isFestivo(day);
      const isToday = new Date().getDate() === day && 
                      new Date().getMonth() === month && 
                      new Date().getFullYear() === year;

      const hasVacations = dateData.total > 0;
      const dayOfWeek = new Date(year, month, day).getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      days.push(
        <div
          key={day}
          onClick={() => {
            if (hasVacations && isManagerOrAdmin) {
              setSelectedDate({ day, month, year, data: dateData });
              setShowDetails(true);
            }
          }}
          style={{
            padding: '8px',
            textAlign: 'center',
            borderRadius: '8px',
            backgroundColor: festivo ? '#FEF3C7' : 
                           hasVacations ? (isManagerOrAdmin ? '#DBEAFE' : '#D1FAE5') : 
                           isWeekend ? '#F3F4F6' : 'white',
            border: isToday ? '2px solid #667eea' : '1px solid #E5E7EB',
            cursor: (hasVacations && isManagerOrAdmin) ? 'pointer' : 'default',
            position: 'relative',
            minHeight: '60px'
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: isToday ? 700 : 600, color: festivo ? '#92400E' : isWeekend ? '#9CA3AF' : '#1F2937' }}>
            {day}
          </div>
          {festivo && (
            <div style={{ fontSize: '16px', marginTop: '2px' }}>🎉</div>
          )}
          {hasVacations && (
            <div style={{ 
              marginTop: '4px', 
              fontSize: isManagerOrAdmin ? '18px' : '10px',
              fontWeight: 700,
              color: isManagerOrAdmin ? '#667eea' : '#10B981'
            }}>
              {isManagerOrAdmin ? `${dateData.total}👤` : '✓'}
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button 
            onClick={() => changeMonth(-1)}
            style={{ padding: '8px 12px', backgroundColor: '#8B5CF6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
          >
            ←
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>
            {monthNames[month]} {year}
          </h2>
          <button 
            onClick={() => changeMonth(1)}
            style={{ padding: '8px 12px', backgroundColor: '#8B5CF6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
          >
            →
          </button>
        </div>

        {/* Leyenda */}
        <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: '10px', fontSize: '12px' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '16px', height: '16px', backgroundColor: '#FEF3C7', borderRadius: '4px' }}></div>
              <span>Festivo</span>
            </div>
            {isManagerOrAdmin ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '16px', height: '16px', backgroundColor: '#DBEAFE', borderRadius: '4px' }}></div>
                <span>Equipo de vacaciones</span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '16px', height: '16px', backgroundColor: '#D1FAE5', borderRadius: '4px' }}></div>
                <span>Mis vacaciones</span>
              </div>
            )}
          </div>
        </div>

        {/* Días de la semana */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
            <div key={day} style={{ textAlign: 'center', fontWeight: 600, fontSize: '12px', color: '#6B7280', padding: '4px' }}>
              {day}
            </div>
          ))}
        </div>

        {/* Calendario */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
          {renderCalendar()}
        </div>
      </div>

      {/* Modal de Detalles (Solo para Managers/Admins) */}
      {showDetails && selectedDate && (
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
            maxWidth: '500px',
            width: '100%',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 16px 0' }}>
              {selectedDate.day} de {monthNames[selectedDate.month]} {selectedDate.year}
            </h2>

            <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#6B7280' }}>
              <strong>{selectedDate.data.total}</strong> {selectedDate.data.total === 1 ? 'persona' : 'personas'} de vacaciones
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {selectedDate.data.users.map(user => (
                <div 
                  key={user.id || user._id}
                  style={{
                    backgroundColor: user.type === 'vacation' ? '#EFF6FF' : '#FEF3C7',
                    border: `2px solid ${user.type === 'vacation' ? '#DBEAFE' : '#FCD34D'}`,
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                >
                  <h3 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: 700 }}>
                    {user.type === 'vacation' ? '🏖️' : '🏥'} {user.name}
                  </h3>
                  <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>
                    📧 {user.email}
                  </p>
                  <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>
                    📅 Del {new Date(user.startDate).toLocaleDateString('es-ES')} al {new Date(user.endDate).toLocaleDateString('es-ES')}
                  </p>
                  {user.reason && (
                    <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#4B5563', fontStyle: 'italic' }}>
                      💬 {user.reason}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowDetails(false)}
              style={{
                width: '100%',
                marginTop: '16px',
                padding: '10px',
                backgroundColor: '#6B7280',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '14px',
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
