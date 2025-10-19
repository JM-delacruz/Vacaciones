import React, { useState, useEffect } from "react";
import { getUserData } from "../../services/userService";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { BsCalendarDate } from "react-icons/bs";
import { MdSick } from "react-icons/md";
import { RiFileList2Line } from "react-icons/ri";
import { IoMdSettings } from "react-icons/io";
import { GiProgression } from "react-icons/gi";
import { BiUser } from "react-icons/bi";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const updatedUser = await getUserData(parsedUser.id);
        setUser(updatedUser);
      } else {
        navigate("/login");
      }
    };
    fetchUser();
  }, [navigate]);

  if (!user) return null;

  // 🔧 Redondeamos directamente el cálculo base
  const availableDays = Math.round(user.vacationDaysTotal - user.vacationDaysUsed);
  const totalDays = Math.round(user.vacationDaysTotal);
  const usedDays = Math.round(user.vacationDaysUsed);
  const usedPercent = Math.round((user.vacationDaysUsed / user.vacationDaysTotal) * 100);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg flex items-center"
          >
            <FaSignOutAlt className="mr-2" /> Salir
          </button>
        </div>
        <p className="text-lg">{user.name} • {user.department}</p>

        <div className="mt-6 bg-white bg-opacity-20 rounded-2xl shadow-xl p-6 text-center">
          <h2 className="text-lg font-semibold mb-2">Disponibles</h2>
          <p className="text-5xl font-bold">{availableDays}</p>
        </div>

        <div className="mt-6 bg-white bg-opacity-20 rounded-2xl p-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Uso</span>
            <span>{usedPercent}%</span>
          </div>
          <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
            <div
              className="bg-blue-400 h-2 rounded-full"
              style={{ width: `${usedPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <button
            onClick={() => setShowModal(true)}
            className="flex flex-col items-center bg-white bg-opacity-20 rounded-2xl p-4"
          >
            <BsCalendarDate size={30} />
            <span className="mt-2 text-sm">Vacaciones</span>
          </button>

          <button className="flex flex-col items-center bg-white bg-opacity-20 rounded-2xl p-4">
            <MdSick size={30} />
            <span className="mt-2 text-sm">Baja</span>
          </button>

          <button className="flex flex-col items-center bg-white bg-opacity-20 rounded-2xl p-4">
            <RiFileList2Line size={30} />
            <span className="mt-2 text-sm">Historial</span>
          </button>

          <button className="flex flex-col items-center bg-white bg-opacity-20 rounded-2xl p-4">
            <BsCalendarDate size={30} />
            <span className="mt-2 text-sm">Calendario</span>
          </button>
        </div>

        <button className="mt-6 w-full flex items-center justify-center bg-white bg-opacity-20 rounded-2xl py-3 text-sm">
          <IoMdSettings className="mr-2" /> Cambiar Contraseña
        </button>

        <div className="mt-6 text-center">
          <h3 className="text-lg font-semibold">Admin</h3>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <button className="bg-white bg-opacity-20 rounded-2xl p-3 flex flex-col items-center">
              <GiProgression size={26} />
              <span className="text-sm">Panel</span>
            </button>
            <button className="bg-white bg-opacity-20 rounded-2xl p-3 flex flex-col items-center">
              <BiUser size={26} />
              <span className="text-sm">Usuarios</span>
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white text-gray-800 rounded-2xl p-6 w-80 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <BsCalendarDate className="mr-2" /> Días Disponibles
            </h2>
            <p className="mb-2">Total asignado: <strong>{totalDays} días</strong></p>
            <p className="mb-2 text-red-500">Usados: <strong>{usedDays} días</strong></p>
            <p className="mb-4 text-green-600 font-semibold">Disponibles: <strong>{availableDays} días</strong></p>
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded-lg mb-2"
              onClick={() => navigate("/vacations")}
            >
              Solicitar Vacaciones
            </button>
            <button
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 w-full py-2 rounded-lg"
              onClick={() => setShowModal(false)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
