// Base de datos de festivos para Lanzarote
// Incluye festivos nacionales, autonómicos y locales por municipio

// FESTIVOS 2025
const holidays2025 = [
  // Nacionales
  { date: '2025-01-01', name: 'Año Nuevo', scope: 'nacional' },
  { date: '2025-01-06', name: 'Reyes Magos', scope: 'nacional' },
  { date: '2025-04-18', name: 'Viernes Santo', scope: 'nacional' },
  { date: '2025-05-01', name: 'Día del Trabajo', scope: 'nacional' },
  { date: '2025-08-15', name: 'Asunción de la Virgen', scope: 'nacional' },
  { date: '2025-10-12', name: 'Día de la Hispanidad', scope: 'nacional' },
  { date: '2025-11-01', name: 'Todos los Santos', scope: 'nacional' },
  { date: '2025-12-06', name: 'Día de la Constitución', scope: 'nacional' },
  { date: '2025-12-08', name: 'Inmaculada Concepción', scope: 'nacional' },
  { date: '2025-12-25', name: 'Navidad', scope: 'nacional' },
  
  // Canarias
  { date: '2025-05-30', name: 'Día de Canarias', scope: 'autonomico' },
  
  // Lanzarote - Locales por municipio
  { date: '2025-02-17', name: 'Carnaval', scope: 'local', municipalities: ['Arrecife', 'Teguise', 'San Bartolomé', 'Tías', 'Yaiza', 'Tinajo', 'Haría'] },
  { date: '2025-09-15', name: 'Nuestra Señora de los Dolores', scope: 'local', municipalities: ['Yaiza', 'Teguise'] },
  { date: '2025-08-24', name: 'San Bartolomé', scope: 'local', municipalities: ['San Bartolomé'] },
  { date: '2025-09-16', name: 'San Ginés', scope: 'local', municipalities: ['Arrecife'] },
  { date: '2025-10-07', name: 'Nuestra Señora del Rosario', scope: 'local', municipalities: ['Tías'] },
  { date: '2025-09-29', name: 'San Miguel Arcángel', scope: 'local', municipalities: ['Tinajo'] },
  { date: '2025-08-29', name: 'San Juan Degollado', scope: 'local', municipalities: ['Haría'] },
];

// FESTIVOS 2026
const holidays2026 = [
  // Nacionales
  { date: '2026-01-01', name: 'Año Nuevo', scope: 'nacional' },
  { date: '2026-01-06', name: 'Reyes Magos', scope: 'nacional' },
  { date: '2026-04-03', name: 'Viernes Santo', scope: 'nacional' },
  { date: '2026-05-01', name: 'Día del Trabajo', scope: 'nacional' },
  { date: '2026-08-15', name: 'Asunción de la Virgen', scope: 'nacional' },
  { date: '2026-10-12', name: 'Día de la Hispanidad', scope: 'nacional' },
  { date: '2026-11-01', name: 'Todos los Santos', scope: 'nacional' },
  { date: '2026-12-06', name: 'Día de la Constitución', scope: 'nacional' },
  { date: '2026-12-08', name: 'Inmaculada Concepción', scope: 'nacional' },
  { date: '2026-12-25', name: 'Navidad', scope: 'nacional' },
  
  // Canarias
  { date: '2026-05-30', name: 'Día de Canarias', scope: 'autonomico' },
  
  // Lanzarote - Locales por municipio
  { date: '2026-02-16', name: 'Carnaval', scope: 'local', municipalities: ['Arrecife', 'Teguise', 'San Bartolomé', 'Tías', 'Yaiza', 'Tinajo', 'Haría'] },
  { date: '2026-09-15', name: 'Nuestra Señora de los Dolores', scope: 'local', municipalities: ['Yaiza', 'Teguise'] },
  { date: '2026-08-24', name: 'San Bartolomé', scope: 'local', municipalities: ['San Bartolomé'] },
  { date: '2026-09-16', name: 'San Ginés', scope: 'local', municipalities: ['Arrecife'] },
  { date: '2026-10-07', name: 'Nuestra Señora del Rosario', scope: 'local', municipalities: ['Tías'] },
  { date: '2026-09-29', name: 'San Miguel Arcángel', scope: 'local', municipalities: ['Tinajo'] },
  { date: '2026-08-29', name: 'San Juan Degollado', scope: 'local', municipalities: ['Haría'] },
];

// Combinar todos los festivos
const allHolidays = [...holidays2025, ...holidays2026];

/**
 * Obtiene los festivos que aplican para un municipio específico
 * @param {string} municipality - Nombre del municipio
 * @returns {Array} Lista de festivos aplicables
 */
export const getHolidaysForMunicipality = (municipality) => {
  return allHolidays.filter(holiday => {
    if (holiday.scope === 'nacional' || holiday.scope === 'autonomico') {
      return true;
    }
    if (holiday.scope === 'local' && holiday.municipalities) {
      return holiday.municipalities.includes(municipality);
    }
    return false;
  });
};

/**
 * Verifica si una fecha específica es festivo en un municipio
 * @param {string} date - Fecha en formato YYYY-MM-DD
 * @param {string} municipality - Nombre del municipio
 * @returns {boolean} true si es festivo
 */
export const isHoliday = (date, municipality) => {
  const holidays = getHolidaysForMunicipality(municipality);
  return holidays.some(h => h.date === date);
};

/**
 * Obtiene el nombre del festivo si la fecha es festiva
 * @param {string} date - Fecha en formato YYYY-MM-DD
 * @param {string} municipality - Nombre del municipio
 * @returns {string|null} Nombre del festivo o null
 */
export const getHolidayName = (date, municipality) => {
  const holidays = getHolidaysForMunicipality(municipality);
  const holiday = holidays.find(h => h.date === date);
  return holiday ? holiday.name : null;
};

/**
 * Obtiene todos los festivos entre dos fechas para un municipio
 * @param {string} startDate - Fecha inicio en formato YYYY-MM-DD
 * @param {string} endDate - Fecha fin en formato YYYY-MM-DD
 * @param {string} municipality - Nombre del municipio
 * @returns {Array} Lista de festivos en el rango
 */
export const getHolidaysBetweenDates = (startDate, endDate, municipality) => {
  const holidays = getHolidaysForMunicipality(municipality);
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return holidays.filter(holiday => {
    const holidayDate = new Date(holiday.date);
    return holidayDate >= start && holidayDate <= end;
  }).map(holiday => ({
    ...holiday,
    formattedDate: new Date(holiday.date).toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    })
  }));
};

/**
 * Cuenta el número de festivos entre dos fechas
 * @param {string} startDate - Fecha inicio en formato YYYY-MM-DD
 * @param {string} endDate - Fecha fin en formato YYYY-MM-DD
 * @param {string} municipality - Nombre del municipio
 * @returns {number} Cantidad de festivos
 */
export const countHolidaysBetweenDates = (startDate, endDate, municipality) => {
  return getHolidaysBetweenDates(startDate, endDate, municipality).length;
};

export default allHolidays;
