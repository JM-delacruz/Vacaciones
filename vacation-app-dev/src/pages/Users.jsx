import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function Users() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const departments = useStore(state => state.departments);
  const refreshUsers = useStore(state => state.refreshUsers);
  const refreshDepartments = useStore(state => state.refreshDepartments);
  const addUser = useStore(state => state.addUser);
  const updateUser = useStore(state => state.updateUser);
  const deleteUser = useStore(state => state.deleteUser);
  const resetPassword = useStore(state => state.resetPassword);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showResetPassword, setShowResetPassword] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'employee',
    municipality: '',
    departmentId: '',
    vacationDaysTotal: 48
  });

  const municipalities = ['Arrecife', 'Haría', 'San Bartolomé', 'Teguise', 'Tías', 'Tinajo', 'Yaiza'];

  useEffect(() => {
    refreshUsers();
    refreshDepartments();
  }, []);

  const canManageUser = (targetUser) => {
    if (currentUser.role === 'superadmin') return true;
    if (currentUser.role === 'admin') {
      return targetUser.role !== 'superadmin';
    }
    if (currentUser.role === 'manager') {
      return targetUser.departmentId === currentUser.departmentId && 
             targetUser.role === 'employee';
    }
    return false;
  };

  const filteredUsers = users.filter(canManageUser);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await updateUser(editingUser.id || editingUser._id, formData);
      } else {
        await addUser(formData);
      }
      await refreshUsers();
      setShowModal(false);
      setEditingUser(null);
      setFormData({ name: '', email: '', role: 'employee', municipality: '', departmentId: '', vacationDaysTotal: 48 });
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDelete = async (userId) => {
    if (confirm('¿Eliminar este usuario?')) {
      try {
        await deleteUser(userId);
        await refreshUsers();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  const handleResetPassword = async (userId) => {
    if (!newPassword || newPassword.length < 6) {
      alert('La contraseña debe tener mínimo 6 caracteres');
      return;
    }

    if (confirm('¿Restablecer la contraseña de este usuario? El usuario deberá cambiarla en su próximo inicio de sesión.')) {
      try {
        await resetPassword(userId, newPassword);
        alert('✅ Contraseña restablecida correctamente');
        setShowResetPassword(null);
        setNewPassword('');
      } catch (error) {
        alert('❌ Error: ' + error.message);
      }
    }
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      municipality: user.municipality,
      departmentId: user.departmentId || '',
      vacationDaysTotal: user.vacationDaysTotal
    });
    setShowModal(true);
  };

  const getRoleBadge = (role) => {
    const styles = {
      superadmin: { bg: '#DC2626', icon: '👑', text: 'Super' },
      admin: { bg: '#7C3AED', icon: '🛡️', text: 'Admin' },
      manager: { bg: '#2563EB', icon: '👨‍💼', text: 'Manager' },
      employee: { bg: '#10B981', icon: '👤', text: 'Empleado' }
    };
    const style = styles[role] || styles.employee;
    return (
      <span style={{ 
        display: 'inline-block',
        padding: '4px 10px', 
        backgroundColor: style.bg, 
        color: 'white', 
        borderRadius: '12px', 
        fontSize: '11px', 
        fontWeight: 600 
      }}>
        {style.icon} {style.text}
      </span>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '22px', margin: 0, color: '#1F2937' }}>👤 Usuarios</h1>
          <button
            onClick={() => {
              setEditingUser(null);
              setFormData({ name: '', email: '', role: 'employee', municipality: '', departmentId: '', vacationDaysTotal: 48 });
              setShowModal(true);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#14B8A6',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            + Nuevo
          </button>
        </div>

        {filteredUsers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            <p style={{ fontSize: '50px', margin: '0 0 10px 0' }}>👥</p>
            <p style={{ margin: 0 }}>No hay usuarios</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredUsers.map(user => {
              const userId = user.id || user._id;
              
              return (
                <div 
                  key={userId}
                  style={{
                    backgroundColor: '#F9FAFB',
                    border: '2px solid #E5E7EB',
                    borderRadius: '14px',
                    padding: '14px'
                  }}
                >
                  <div style={{ marginBottom: '10px' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 700 }}>{user.name}</h3>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>📧 {user.email}</p>
                    <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#6B7280' }}>📍 {user.municipality}</p>
                    <div style={{ marginBottom: '8px' }}>
                      {getRoleBadge(user.role)}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#667eea' }}>
                      📅 {user.vacationDaysTotal} días totales
                    </p>
                  </div>

                  {/* SOLO UN BOTÓN DE PRUEBA */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => alert('Botón funciona!')}
                      style={{
                        flex: 1,
                        padding: '10px',
                        backgroundColor: '#F59E0B',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      TEST
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
