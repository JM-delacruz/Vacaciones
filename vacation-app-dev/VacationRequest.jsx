import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { submitVacationRequest } from "../services/vacationService";
import { getUserData } from "../services/userService";

const VacationRequest = () => {
  const { user } = useAuth();
  const [targetUser, setTargetUser] = useState(null);
  const [totalDays, setTotalDays] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTargetUser = async () => {
      const data = await getUserData(user.id);
      setTargetUser(data);
    };
    fetchTargetUser();
  }, [user]);

  // ✅ Redondeamos también los días disponibles aquí
  const availableDays = targetUser ? Math.round(targetUser.vacationDaysTotal - targetUser.vacationDaysUsed) : 0;

  const handleSubmit = async () => {
    if (totalDays > availableDays) {
      setError(`No hay suficientes días disponibles. Disponibles: ${availableDays}`);
      return;
    }
    await submitVacationRequest(user.id, totalDays);
    alert("Solicitud enviada correctamente");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Solicitar vacaciones</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {targetUser && (
        <p className="mb-4">
          <strong>{targetUser.name}</strong> tiene{" "}
          <strong style={{ color: "#667eea" }}>{availableDays} días disponibles</strong>
        </p>
      )}

      <label className="block mb-2">Número de días solicitados:</label>
      <input
        type="number"
        value={totalDays}
        onChange={(e) => setTotalDays(Number(e.target.value))}
        className="border rounded-lg p-2 w-full mb-4"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Enviar solicitud
      </button>
    </div>
  );
};

export default VacationRequest;
