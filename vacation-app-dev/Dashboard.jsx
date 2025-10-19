import React, { useEffect, useState } from "react";
import { getUserData } from "../services/userService";
import { VacationSummary } from "../components/VacationSummary";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [updatedUser, setUpdatedUser] = useState(user);

  useEffect(() => {
    const fetchUserData = async () => {
      const data = await getUserData(user.id);
      setUpdatedUser(data);
    };
    fetchUserData();
  }, [user]);

  // ✅ Redondeamos los días disponibles a número entero
  const availableDays = Math.round(updatedUser.vacationDaysTotal - updatedUser.vacationDaysUsed);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Panel de Vacaciones</h1>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <div className="bg-white shadow-md rounded-xl p-4 text-center">
          <p className="text-gray-500">Días disponibles</p>
          <p className="text-4xl font-bold text-green-600">{availableDays}</p>
          <p className="text-gray-400">días</p>
        </div>

        <VacationSummary user={updatedUser} />
      </div>
    </div>
  );
};

export default Dashboard;
