export const holidays2026 = [
  { date: '2026-01-01', name: 'Año Nuevo', type: 'nacional' },
  { date: '2026-01-06', name: 'Epifanía del Señor', type: 'nacional' },
  { date: '2026-04-02', name: 'Jueves Santo', type: 'nacional' },
  { date: '2026-04-03', name: 'Viernes Santo', type: 'nacional' },
  { date: '2026-05-01', name: 'Fiesta del Trabajo', type: 'nacional' },
  { date: '2026-05-30', name: 'Día de Canarias', type: 'regional' },
  { date: '2026-08-15', name: 'Asunción de la Virgen', type: 'nacional' },
  { date: '2026-10-12', name: 'Fiesta Nacional de España', type: 'nacional' },
  { date: '2026-11-02', name: 'Todos los Santos', type: 'nacional' },
  { date: '2026-12-08', name: 'Inmaculada Concepción', type: 'nacional' },
  { date: '2026-12-25', name: 'Natividad del Señor', type: 'nacional' },
  { date: '2026-09-15', name: 'Nuestra Señora de Los Volcanes', type: 'insular' },
  { date: '2026-02-17', name: 'Martes de Carnaval', type: 'local', municipality: 'Arrecife' },
  { date: '2026-09-25', name: 'San Ginés', type: 'local', municipality: 'Arrecife' },
  { date: '2026-02-17', name: 'Martes de Carnaval', type: 'local', municipality: 'Haría' },
  { date: '2026-06-24', name: 'San Juan', type: 'local', municipality: 'Haría' },
  { date: '2026-02-17', name: 'Martes de Carnaval', type: 'local', municipality: 'San Bartolomé' },
  { date: '2026-08-24', name: 'San Bartolomé', type: 'local', municipality: 'San Bartolomé' },
  { date: '2026-07-16', name: 'Virgen del Carmen', type: 'local', municipality: 'Teguise' },
  { date: '2026-08-05', name: 'Nuestra Señora de Las Nieves', type: 'local', municipality: 'Teguise' },
  { date: '2026-02-02', name: 'Virgen de La Candelaria', type: 'local', municipality: 'Tías' },
  { date: '2026-02-17', name: 'Martes de Carnaval', type: 'local', municipality: 'Tías' },
  { date: '2026-02-17', name: 'Martes de Carnaval', type: 'local', municipality: 'Tinajo' },
  { date: '2026-06-24', name: 'San Juan Bautista', type: 'local', municipality: 'Tinajo' },
  { date: '2026-07-07', name: 'San Marcial del Rubicón', type: 'local', municipality: 'Yaiza' },
  { date: '2026-09-08', name: 'Nuestra Señora de los Remedios', type: 'local', municipality: 'Yaiza' },
];

export const municipalities = ['Arrecife', 'Haría', 'San Bartolomé', 'Teguise', 'Tías', 'Tinajo', 'Yaiza'];

export const getHolidaysByMunicipality = (municipality) => {
  return holidays2026.filter(h => 
    h.type === 'nacional' || h.type === 'regional' || h.type === 'insular' || 
    (h.type === 'local' && h.municipality === municipality)
  );
};

export const isHoliday = (date, municipality) => {
  const dateStr = date instanceof Date ? date.toISOString().split('T')[0] : date;
  const municipalityHolidays = getHolidaysByMunicipality(municipality);
  return municipalityHolidays.some(h => h.date === dateStr);
};

