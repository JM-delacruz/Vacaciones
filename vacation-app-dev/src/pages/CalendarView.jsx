import { useState } from 'react';
import { useStore } from '../stores/useStore';
import { getHolidaysByMunicipality } from '../data/holidays';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarView() {
  const [date, setDate] = useState(new Date(2026, 0, 1));
  const currentUser = useStore(state => state.currentUser);
  const vacationRequests = useStore(state => state.vacationRequests);
  const holidays = getHolidaysByMunicipality(currentUser.municipality);
  
  const getDaysInMonth = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const getFirstDay = (d) => {
    const day = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
    return day === 0 ? 6 : day - 1;
  };
  
  const prevMonth = () => setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
  const nextMonth = () => setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));
  
  const daysInMonth = getDaysInMonth(date);
  const firstDayOfWeek = getFirstDay(date);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfWeek }, (_, i) => i);
  
  const isVacationDay = (day) => {
    const checkDate = new Date(date.getFullYear(), date.getMonth(), day).toISOString().split('T')[0];
    return vacationRequests.some(req => 
      req.userId === currentUser.id && 
      req.status === 'approved' && 
      checkDate >= req.startDate && 
      checkDate <= req.endDate
    );
  };
  
  const isHoliday = (day) => {
    const checkDate = new Date(date.getFullYear(), date.getMonth(), day).toISOString().split('T')[0];
    return holidays.some(h => h.date === checkDate);
  };
  
  const getHolidayName = (day) => {
    const checkDate = new Date(date.getFullYear(), date.getMonth(), day).toISOString().split('T')[0];
    const holiday = holidays.find(h => h.date === checkDate);
    return holiday ? holiday.name : '';
  };

  const isWeekend = (day) => {
    const checkDay = new Date(date.getFullYear(), date.getMonth(), day).getDay();
    return checkDay === 0 || checkDay === 6;
  };

  const getDayStyle = (day) => {
    const vacation = isVacationDay(day);
    const holiday = isHoliday(day);
    const weekend = isWeekend(day);
    
    if (vacation) return { backgroundColor: '#3B82F6', color: 'white', fontWeight: 'bold' };
    if (holiday) return { backgroundColor: '#F59E0B', color: 'white', fontWeight: 'bold' };
    if (weekend) return { backgroundColor: '#F3F4F6', color: '#6B7280' };
    return { backgroundColor: 'white', border: '2px solid #E5E7EB', color: '#1F2937' };
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #EFF6FF, #F3E8FF)' }}>
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
          <button onClick={() => window.location.hash = ''} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6B7280', background: 'none', border: 'none', fontSize: '16px', marginBottom: '8px', cursor: 'pointer', padding: '8px' }}>
            <ArrowLeft style={{ width: '16px', height: '16px' }} />Volver
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: 0 }}>Calendario 2026</h1>
        </div>
      </header>
      
      <main style={{ maxWidth: '100%', margin: '0 auto', padding: '16px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <button onClick={prevMonth} style={{ padding: '8px', background: '#F3F4F6', border: 'none', borderRadius: '12px', cursor: 'pointer', minWidth: '40px', minHeight: '40px' }}>
              <ChevronLeft style={{ width: '24px', height: '24px', color: '#374151' }} />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', background: 'linear-gradient(to right, #2563EB, #9333EA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textTransform: 'capitalize', margin: 0, flex: 1, textAlign: 'center' }}>
              {date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
            </h2>
            <button onClick={nextMonth} style={{ padding: '8px', background: '#F3F4F6', border: 'none', borderRadius: '12px', cursor: 'pointer', minWidth: '40px', minHeight: '40px' }}>
              <ChevronRight style={{ width: '24px', height: '24px', color: '#374151' }} />
            </button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '4px' }}>
            {['L','M','X','J','V','S','D'].map(d => (
              <div key={d} style={{ textAlign: 'center', fontWeight: 'bold', color: '#374151', fontSize: '12px', padding: '4px 0' }}>
                {d}
              </div>
            ))}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {blanks.map(b => <div key={`blank-${b}`} style={{ width: '100%', paddingBottom: '100%' }} />)}
            {days.map(day => {
              const vacation = isVacationDay(day);
              const holiday = isHoliday(day);
              const holidayName = getHolidayName(day);
              
              return (
                <div 
                  key={day} 
                  style={{ 
                    position: 'relative',
                    width: '100%',
                    paddingBottom: '100%',
                    cursor: 'pointer',
                  }}
                  title={holidayName}
                >
                  <div style={{
                    ...getDayStyle(day),
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'transform 0.2s',
                  }}>
                    <span>{day}</span>
                    {holiday && <span style={{ fontSize: '10px' }}>🎉</span>}
                    {vacation && <span style={{ fontSize: '10px' }}>✈️</span>}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#DBEAFE', padding: '8px', borderRadius: '10px' }}>
              <div style={{ width: '20px', height: '20px', background: 'linear-gradient(to bottom right, #3B82F6, #2563EB)', borderRadius: '6px', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', fontWeight: '500', color: '#374151' }}>Vacaciones</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#FEF3C7', padding: '8px', borderRadius: '10px' }}>
              <div style={{ width: '20px', height: '20px', background: 'linear-gradient(to bottom right, #FBBF24, #F59E0B)', borderRadius: '6px', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', fontWeight: '500', color: '#374151' }}>Festivos</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#F3F4F6', padding: '8px', borderRadius: '10px' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#F3F4F6', border: '2px solid #E5E7EB', borderRadius: '6px', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', fontWeight: '500', color: '#374151' }}>Fin de semana</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#F5F3FF', padding: '8px', borderRadius: '10px' }}>
              <div style={{ width: '20px', height: '20px', border: '3px solid #A855F7', backgroundColor: 'white', borderRadius: '6px', flexShrink: 0 }} />
              <span style={{ fontSize: '11px', fontWeight: '500', color: '#374151' }}>Hoy</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
