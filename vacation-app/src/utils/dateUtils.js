import { getHolidaysByMunicipality } from '../data/holidays';

export const isWeekend = (date) => {
  const day = new Date(date).getDay();
  return day === 0 || day === 6;
};

export const isHoliday = (date, municipality) => {
  const holidays = getHolidaysByMunicipality(municipality);
  const dateStr = new Date(date).toISOString().split('T')[0];
  return holidays.some(h => h.date === dateStr);
};

export const calculateBusinessDays = (startDate, endDate, municipality) => {
  let count = 0;
  let current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    // CUENTA TODOS LOS DÍAS incluyendo fines de semana
    count++;
    current.setDate(current.getDate() + 1);
  }

  return count;
};

export const calculateHolidaysDuringLeave = (startDate, endDate, municipality) => {
  const holidays = getHolidaysByMunicipality(municipality);
  const holidaysInRange = [];
  let current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    const dateStr = current.toISOString().split('T')[0];
    const holiday = holidays.find(h => h.date === dateStr);
    if (holiday) {
      holidaysInRange.push({
        date: dateStr,
        name: holiday.name,
        formattedDate: current.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })
      });
    }
    current.setDate(current.getDate() + 1);
  }

  return holidaysInRange;
};

export const calculateTotalDaysWithHolidays = (startDate, endDate, municipality) => {
  let totalDays = 0;
  let current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    totalDays++;
    current.setDate(current.getDate() + 1);
  }

  return totalDays;
};

export const calculateDaysToDeduct = (startDate, endDate, municipality) => {
  // SOLO cuenta los FESTIVOS durante la baja
  const holidays = calculateHolidaysDuringLeave(startDate, endDate, municipality);
  return holidays.length;
};
