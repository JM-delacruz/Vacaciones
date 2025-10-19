// Datos de prueba para el sistema
import { hashPassword } from '../utils/auth';

export const seedUsers = [
  // Super Admin
  { id: '1', name: 'JM', email: 'admin@empresa.com', password: hashPassword('123456'), role: 'superadmin', municipality: 'Yaiza', vacationDaysTotal: 48, vacationDaysUsed: 0, departmentId: '5', mustChangePassword: true, createdAt: new Date('2024-01-01').toISOString() },
  
  // Admin
  { id: '2', name: 'Miguel Rincón', email: 'director@empresa.com', password: hashPassword('123456'), role: 'admin', municipality: 'Yaiza', vacationDaysTotal: 48, vacationDaysUsed: 15, departmentId: '5', mustChangePassword: true, createdAt: new Date('2024-01-01').toISOString() },
  
  // Managers
  { id: '3', name: 'María García', email: 'jefe1@empresa.com', password: hashPassword('123456'), role: 'manager', municipality: 'Yaiza', vacationDaysTotal: 48, vacationDaysUsed: 10, departmentId: '1', mustChangePassword: true, createdAt: new Date('2024-01-15').toISOString() },
  { id: '4', name: 'José Manuel de la Cruz', email: 'josemadelacruhe@gmail.com', password: hashPassword('123456'), role: 'manager', municipality: 'Teguise', vacationDaysTotal: 48, vacationDaysUsed: 8, departmentId: '2', mustChangePassword: true, createdAt: new Date('2024-01-15').toISOString() },
  { id: '5', name: 'Carmen López', email: 'jefe.cocina@empresa.com', password: hashPassword('123456'), role: 'manager', municipality: 'Arrecife', vacationDaysTotal: 48, vacationDaysUsed: 12, departmentId: '3', mustChangePassword: true, createdAt: new Date('2024-02-01').toISOString() },
  
  // Empleados - Recepción
  { id: '6', name: 'Ana Martínez', email: 'ana.m@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Yaiza', vacationDaysTotal: 48, vacationDaysUsed: 20, departmentId: '1', mustChangePassword: true, createdAt: new Date('2023-06-01').toISOString() },
  { id: '7', name: 'Carlos Rodríguez', email: 'carlos.r@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Yaiza', vacationDaysTotal: 48, vacationDaysUsed: 25, departmentId: '1', mustChangePassword: true, createdAt: new Date('2023-03-15').toISOString() },
  
  // Empleados - Restaurante
  { id: '8', name: 'Manuela Bello', email: 'mbello@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Teguise', vacationDaysTotal: 48, vacationDaysUsed: 18, departmentId: '2', mustChangePassword: true, createdAt: new Date('2023-09-01').toISOString() },
  { id: '9', name: 'Pedro Sánchez', email: 'pedro.s@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Teguise', vacationDaysTotal: 48, vacationDaysUsed: 30, departmentId: '2', mustChangePassword: true, createdAt: new Date('2022-01-10').toISOString() },
  { id: '10', name: 'Laura Fernández', email: 'laura.f@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Arrecife', vacationDaysTotal: 48, vacationDaysUsed: 15, departmentId: '2', mustChangePassword: true, createdAt: new Date('2024-03-01').toISOString() },
  
  // Empleados - Cocina
  { id: '11', name: 'Antonio Ruiz', email: 'antonio.r@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Arrecife', vacationDaysTotal: 48, vacationDaysUsed: 22, departmentId: '3', mustChangePassword: true, createdAt: new Date('2023-07-15').toISOString() },
  { id: '12', name: 'Isabel Torres', email: 'isabel.t@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'San Bartolomé', vacationDaysTotal: 48, vacationDaysUsed: 28, departmentId: '3', mustChangePassword: true, createdAt: new Date('2022-11-01').toISOString() },
  
  // Empleados - Pisos
  { id: '13', name: 'Rosa Jiménez', email: 'rosa.j@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Tías', vacationDaysTotal: 48, vacationDaysUsed: 35, departmentId: '4', mustChangePassword: true, createdAt: new Date('2021-05-01').toISOString() },
  { id: '14', name: 'Francisco Moreno', email: 'francisco.m@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Tías', vacationDaysTotal: 48, vacationDaysUsed: 10, departmentId: '4', mustChangePassword: true, createdAt: new Date('2024-04-01').toISOString() },
  
  // Empleados - Spa
  { id: '15', name: 'Elena Navarro', email: 'elena.n@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Tinajo', vacationDaysTotal: 48, vacationDaysUsed: 12, departmentId: '6', mustChangePassword: true, createdAt: new Date('2024-02-15').toISOString() },
  
  // Empleados - Mantenimiento
  { id: '16', name: 'Miguel Ángel Díaz', email: 'miguel.d@empresa.com', password: hashPassword('123456'), role: 'employee', municipality: 'Haría', vacationDaysTotal: 48, vacationDaysUsed: 16, departmentId: '7', mustChangePassword: true, createdAt: new Date('2023-12-01').toISOString() },
];

export const seedDepartments = [
  { id: '1', name: 'Recepción', managerId: '3', createdAt: new Date('2024-01-01').toISOString() },
  { id: '2', name: 'Restaurante y Bares', managerId: '4', createdAt: new Date('2024-01-01').toISOString() },
  { id: '3', name: 'Cocina', managerId: '5', createdAt: new Date('2024-01-01').toISOString() },
  { id: '4', name: 'Pisos', managerId: null, createdAt: new Date('2024-01-01').toISOString() },
  { id: '5', name: 'Dirección', managerId: '2', createdAt: new Date('2024-01-01').toISOString() },
  { id: '6', name: 'Spa', managerId: null, createdAt: new Date('2024-01-01').toISOString() },
  { id: '7', name: 'Mantenimiento', managerId: null, createdAt: new Date('2024-01-01').toISOString() },
];

// Solicitudes de vacaciones de ejemplo
export const seedVacationRequests = [
  // Aprobadas
  {
    id: 'vr1',
    userId: '8',
    startDate: '2024-12-23',
    endDate: '2024-12-27',
    totalDays: 5,
    reason: 'Vacaciones de Navidad',
    status: 'approved',
    approvedBy: '4',
    approvedAt: new Date('2024-10-01').toISOString(),
    holidaysDuringVacation: [{ date: '2024-12-25', name: 'Navidad' }],
    createdAt: new Date('2024-09-25').toISOString(),
  },
  {
    id: 'vr2',
    userId: '9',
    startDate: '2024-08-01',
    endDate: '2024-08-15',
    totalDays: 15,
    reason: 'Vacaciones de verano',
    status: 'approved',
    approvedBy: '4',
    approvedAt: new Date('2024-07-01').toISOString(),
    holidaysDuringVacation: [],
    createdAt: new Date('2024-06-20').toISOString(),
  },
  {
    id: 'vr3',
    userId: '11',
    startDate: '2024-07-15',
    endDate: '2024-07-29',
    totalDays: 15,
    reason: 'Viaje familiar',
    status: 'approved',
    approvedBy: '5',
    approvedAt: new Date('2024-06-15').toISOString(),
    holidaysDuringVacation: [],
    createdAt: new Date('2024-06-10').toISOString(),
  },
  
  // Pendientes
  {
    id: 'vr4',
    userId: '10',
    startDate: '2024-11-01',
    endDate: '2024-11-07',
    totalDays: 7,
    reason: 'Puente de Todos los Santos',
    status: 'pending',
    holidaysDuringVacation: [{ date: '2024-11-01', name: 'Todos los Santos' }],
    createdAt: new Date('2024-10-10').toISOString(),
  },
  {
    id: 'vr5',
    userId: '15',
    startDate: '2024-12-01',
    endDate: '2024-12-08',
    totalDays: 8,
    reason: 'Puente de la Constitución',
    status: 'pending',
    holidaysDuringVacation: [{ date: '2024-12-06', name: 'Día de la Constitución' }],
    createdAt: new Date('2024-10-12').toISOString(),
  },
  
  // Rechazadas
  {
    id: 'vr6',
    userId: '13',
    startDate: '2024-12-20',
    endDate: '2024-12-31',
    totalDays: 12,
    reason: 'Fin de año',
    status: 'rejected',
    rejectedBy: '2',
    rejectedAt: new Date('2024-10-05').toISOString(),
    rejectionReason: 'Periodo de alta ocupación. Solicita en otra fecha.',
    holidaysDuringVacation: [{ date: '2024-12-25', name: 'Navidad' }],
    createdAt: new Date('2024-10-01').toISOString(),
  },
];

// Bajas médicas de ejemplo
export const seedSickLeaves = [
  {
    id: 'sl1',
    userId: '12',
    type: 'enfermedad',
    startDate: '2024-09-15',
    endDate: '2024-09-20',
    totalDaysDeducted: 0,
    holidaysDuringLeave: [],
    status: 'closed',
    closedAt: new Date('2024-09-21').toISOString(),
    createdAt: new Date('2024-09-15').toISOString(),
  },
  {
    id: 'sl2',
    userId: '7',
    type: 'accidente_no_laboral',
    startDate: '2024-10-01',
    endDate: '2024-10-12',
    totalDaysDeducted: 1,
    holidaysDuringLeave: [{ date: '2024-10-12', name: 'Día de la Hispanidad' }],
    status: 'active',
    createdAt: new Date('2024-10-01').toISOString(),
  },
];
