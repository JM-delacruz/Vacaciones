export function exportToExcel(data, filename = 'export.csv') {
  // Convertir datos a CSV
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const cell = row[header];
        // Escapar comillas y comas
        if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
          return `"${cell.replace(/"/g, '""')}"`;
        }
        return cell;
      }).join(',')
    )
  ].join('\n');

  // Crear blob con BOM para Excel
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Crear link de descarga
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export function exportVacationHistoryToExcel(requests, users) {
  const data = requests.map(req => {
    const user = users.find(u => u.id === req.userId);
    return {
      'Empleado': user?.name || 'Desconocido',
      'Email': user?.email || '',
      'Fecha Inicio': new Date(req.startDate).toLocaleDateString('es-ES'),
      'Fecha Fin': new Date(req.endDate).toLocaleDateString('es-ES'),
      'Total Días': req.totalDays,
      'Estado': req.status === 'approved' ? 'Aprobada' : req.status === 'rejected' ? 'Rechazada' : 'Pendiente',
      'Motivo': req.reason || '',
      'Fecha Solicitud': new Date(req.createdAt).toLocaleDateString('es-ES')
    };
  });

  const filename = `historial-vacaciones-${new Date().toISOString().split('T')[0]}.csv`;
  exportToExcel(data, filename);
}

export function exportUsersToExcel(users, departments) {
  const data = users.map(user => {
    const dept = departments.find(d => d.id === user.departmentId);
    return {
      'Nombre': user.name,
      'Email': user.email,
      'Rol': user.role === 'superadmin' ? 'Super Admin' : user.role === 'admin' ? 'Admin' : user.role === 'manager' ? 'Manager' : 'Empleado',
      'Departamento': dept?.name || 'Sin departamento',
      'Municipio': user.municipality,
      'Días Totales': user.vacationDaysTotal,
      'Días Usados': user.vacationDaysUsed,
      'Días Disponibles': user.vacationDaysTotal - user.vacationDaysUsed
    };
  });

  const filename = `usuarios-${new Date().toISOString().split('T')[0]}.csv`;
  exportToExcel(data, filename);
}
