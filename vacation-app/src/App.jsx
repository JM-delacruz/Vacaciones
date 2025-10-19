import { useEffect, useState } from 'react';
import { useStore } from './stores/useStore';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VacationRequest from './pages/VacationRequest';
import SickLeave from './pages/SickLeave';
import VacationHistory from './pages/VacationHistory';
import VacationCalendar from './pages/VacationCalendar';
import Statistics from './pages/Statistics';
import ChangePassword from './pages/ChangePassword';
import AdminPanel from './pages/AdminPanel';
import UserManagement from './pages/UserManagement';
import DepartmentManagement from './pages/DepartmentManagement';
import PropertyManagement from './pages/PropertyManagement';
import PositionManagement from './pages/PositionManagement';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [route, setRoute] = useState('');
  const currentUser = useStore(state => state.currentUser);
  const checkSession = useStore(state => state.checkSession);

  useEffect(() => {
    const updateRoute = () => {
      const hash = window.location.hash.slice(1) || '';
      setRoute(hash);
    };

    updateRoute();
    window.addEventListener('hashchange', updateRoute);

    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  useEffect(() => {
    if (currentUser) {
      checkSession();
    }
  }, [currentUser, checkSession]);

  if (!currentUser && route !== 'login') {
    return <Login />;
  }

  if (currentUser && route === 'login') {
    return <Dashboard />;
  }

  if (currentUser?.mustChangePassword && route !== 'cambiar-password') {
    return <ChangePassword />;
  }

  switch (route) {
    case 'solicitar-vacaciones':
      return <VacationRequest />;
    case 'baja-medica':
      return <SickLeave />;
    case 'historial':
      return <VacationHistory />;
    case 'calendario':
      return <VacationCalendar />;
    case 'estadisticas':
      return <Statistics />;
    case 'cambiar-password':
      return <ChangePassword />;
    case 'admin':
      return <AdminPanel />;
    case 'usuarios':
      return <UserManagement />;
    case 'departamentos':
      return <DepartmentManagement />;
    case 'propiedades':
      return <PropertyManagement />;
    case 'posiciones':
      return <PositionManagement />;
    case 'admin-dashboard':
      return <AdminDashboard />;
    default:
      return <Dashboard />;
  }
}
