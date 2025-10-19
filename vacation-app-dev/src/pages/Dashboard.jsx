import React, { useEffect, useState } from 'react';
import { getUserData } from '../services/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [approvedVacations, setApprovedVacations] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const userData = await getUserData();
      setUser(userData);
      setApprovedVacations(userData.approvedVacations || []);
    }
    fetchData();
  }, []);

  if (!user) return <p>Cargando...</p>;

  const vacationDaysUsed = Math.round(approvedVacations.reduce((sum, req) => sum + req.totalDays, 0));
  const availableDays = Math.round(user.vacationDaysTotal - vacationDaysUsed);
  const usedPercent = Math.round((vacationDaysUsed / user.vacationDaysTotal) * 100);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Panel de Vacaciones</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-green-100 rounded-lg shadow-md text-center">
          <p className="text-gray-700">Días disponibles</p>
          <p className="text-5xl font-bold text-green-600">{availableDays}</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded-lg shadow-md text-center">
          <p className="text-gray-700">Días usados</p>
          <p className="text-5xl font-bold text-yellow-600">{vacationDaysUsed}</p>
        </div>
        <div className="p-4 bg-blue-100 rounded-lg shadow-md text-center">
          <p className="text-gray-700">% utilizado</p>
          <p className="text-5xl font-bold text-blue-600">{usedPercent}%</p>
        </div>
      </div>
    </div>
  );
}
