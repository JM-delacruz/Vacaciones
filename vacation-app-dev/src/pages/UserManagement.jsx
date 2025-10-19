import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function UserManagement() {
  const currentUser = useStore(state => state.currentUser);
  const users = useStore(state => state.users);
  const properties = useStore(state => state.properties);
  const departments = useStore(state => state.departments);
  const refreshUsers = useStore(state => state.refreshUsers);
  const refreshProperties = useStore(state => state.refreshProperties);
  const refreshDepartments = useStore(state => state.refreshDepartments);
  const addUser = useStore(state => state.addUser);
  const updateUser = useStore(state => state.updateUser);
  const deleteUser = useStore(state => state.deleteUser);
  const deactivateUser = useStore(state => state.deactivateUser);
  const reactivateUser = useStore(state => state.reactivateUser);
  const resetPassword = useStore(state => state.resetPassword);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showResetPassword, setShowResetPassword] = useState(null);
  const [showDeactivateModal, setShowDeactivateModal] = useState(null);
  const [showReactivateModal, setShowReactivateModal] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [terminationDate, setTerminationDate] = useState('');
  const [hireDate, setHireDate] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'employee',
    propertyId: '',
    departmentId: '',
    vacationDaysTotal: 48
  });

  useEffect(() => {
    refreshUsers();
    refreshProperties();
    refreshDepartments();
  }, []);

  const canManageUser = (targetUser) => {
    if (!currentUser) return false;
    if (currentUser.role === 'superadmin') return true;
    if (currentUser.role === 'admin') {
      return targetUser.propertyId === currentUser.propertyId && targetUser.role !== 'superadmin';
    }
    if (currentUser.role === 'manager') {
      return targetUser.propertyId === currentUser.propertyId &&
             targetUser.departmentId === currentUser.departmentId && 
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
      setFormData({ name: '', email: '', role: 'employee', propertyId: '', departmentId: '', vacationDaysTotal: 48 });
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDelete = async (userId) => {
    if (confirm('¿Eliminar este usuario permanentemente?')) {
      try {
        await deleteUser(userId);
        await refreshUsers();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  const handleDeactivate = async (userId) => {
    if (!terminationDate) {
      alert('Debes seleccionar una fecha de baja');
      return;
    }

    try {
      await deactivateUser(userId, terminationDate);
      await refreshUsers();
      setShowDeactivateModal(null);
      setTerminationDate('');
      alert('✅ Usuario dado de baja correctamente');
    } catch (error) {
      alert('❌ Error: ' + error.message);
    }
  };

  const handleReactivate = async (userId) => {
    if (!hireDate) {
      alert('Debes seleccionar una fecha de alta');
      return;
    }

    try {
      await reactivateUser(userId, hireDate);
      await refreshUsers();
      setShowReactivateModal(null);
      setHireDate('');
      alert('✅ Usuario reactivado correctamente');
    } catch (error) {
      alert('❌ Error: ' + error.message);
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
      propertyId: user.propertyId || '',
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

  const getPropertyName = (propertyId) => {
    const property = properties.find(p => (p.id || p._id) === propertyId);
    return property ? property.name : 'Sin asignar';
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
              setFormData({ name: '', email: '', role: 'employee', propertyId: '', departmentId: '', vacationDaysTotal: 48 });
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
              const isResetting = showResetPassword === userId;
              const isDeactivating = showDeactivateModal === userId;
              const isReactivating = showReactivateModal === userId;
              
              return (
                <div 
                  key={userId}
                  style={{
                    backgroundColor: user.isActive === false ? '#FEE2E2' : '#F9FAFB',
                    border: `2px solid ${user.isActive === false ? '#FCA5A5' : '#E5E7EB'}`,
                    borderRadius: '14px',
                    padding: '14px'
                  }}
                >
                  <div style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>{user.name}</h3>
                      {user.isActive === false && (
                        <span style={{ fontSize: '11px', backgroundColor: '#DC2626', color: 'white', padding: '4px 8px', borderRadius: '8px', fontWeight: 600 }}>
                          INACTIVO
                        </span>
                      )}
                    </div>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>📧 {user.email}</p>
                    <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#6B7280' }}>🏨 {getPropertyName(user.propertyId)}</p>
                    <div style={{ marginBottom: '8px' }}>
                      {getRoleBadge(user.role)}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#667eea' }}>
                      📅 {user.vacationDaysTotal} días totales
                    </p>
                  </div>

                  {isResetting && (
                    <div style={{ 
                      marginBottom: '12px', 
                      padding: '14px', 
                      backgroundColor: '#FEF3C7', 
                      borderRadius: '12px',
                      border: '2px solid #FCD34D'
                    }}>
                      <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#92400E' }}>
                        🔒 Restablecer Contraseña
                      </h4>
                      <input
                        type="text"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Nueva contraseña (mínimo 6 caracteres)"
                        autoFocus
                        style={{
                          width: '100%',
                          padding: '10px',
                          border: '2px solid #FCD34D',
                          borderRadius: '8px',
                          fontSize: '14px',
                          marginBottom: '10px',
                          boxSizing: 'border-box'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleResetPassword(userId)}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#F59E0B',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ✅ Confirmar
                        </button>
                        <button
                          onClick={() => {
                            setShowResetPassword(null);
                            setNewPassword('');
                          }}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#6B7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ❌ Cancelar
                        </button>
                      </div>
                    </div>
                  )}

                  {isDeactivating && (
                    <div style={{ 
                      marginBottom: '12px', 
                      padding: '14px', 
                      backgroundColor: '#FEE2E2', 
                      borderRadius: '12px',
                      border: '2px solid #FCA5A5'
                    }}>
                      <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#991B1B' }}>
                        📋 Dar de Baja
                      </h4>
                      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: '#991B1B' }}>
                        Fecha de baja:
                      </label>
                      <input
                        type="date"
                        value={terminationDate}
                        onChange={(e) => setTerminationDate(e.target.value)}
                        autoFocus
                        style={{
                          width: '100%',
                          padding: '10px',
                          border: '2px solid #FCA5A5',
                          borderRadius: '8px',
                          fontSize: '14px',
                          marginBottom: '10px',
                          boxSizing: 'border-box'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleDeactivate(userId)}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#DC2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ✅ Confirmar Baja
                        </button>
                        <button
                          onClick={() => {
                            setShowDeactivateModal(null);
                            setTerminationDate('');
                          }}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#6B7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ❌ Cancelar
                        </button>
                      </div>
                    </div>
                  )}

                  {isReactivating && (
                    <div style={{ 
                      marginBottom: '12px', 
                      padding: '14px', 
                      backgroundColor: '#D1FAE5', 
                      borderRadius: '12px',
                      border: '2px solid #6EE7B7'
                    }}>
                      <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700, color: '#065F46' }}>
                        ✅ Dar de Alta
                      </h4>
                      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: '#065F46' }}>
                        Fecha de alta:
                      </label>
                      <input
                        type="date"
                        value={hireDate}
                        onChange={(e) => setHireDate(e.target.value)}
                        autoFocus
                        style={{
                          width: '100%',
                          padding: '10px',
                          border: '2px solid #6EE7B7',
                          borderRadius: '8px',
                          fontSize: '14px',
                          marginBottom: '10px',
                          boxSizing: 'border-box'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleReactivate(userId)}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#10B981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ✅ Confirmar Alta
                        </button>
                        <button
                          onClick={() => {
                            setShowReactivateModal(null);
                            setHireDate('');
                          }}
                          style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#6B7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '13px'
                          }}
                        >
                          ❌ Cancelar
                        </button>
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => openEdit(user)}
                      style={{
                        flex: 1,
                        minWidth: '80px',
                        padding: '10px',
                        backgroundColor: '#3B82F6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      onClick={() => {
                        setShowResetPassword(userId);
                        setNewPassword('');
                      }}
                      style={{
                        flex: 1,
                        minWidth: '80px',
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
                      🔒 Reset
                    </button>
                    {user.isActive !== false ? (
                      <button
                        onClick={() => {
                          setShowDeactivateModal(userId);
                          setTerminationDate(new Date().toISOString().split('T')[0]);
                        }}
                        style={{
                          flex: 1,
                          minWidth: '80px',
                          padding: '10px',
                          backgroundColor: '#EF4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        📋 Baja
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setShowReactivateModal(userId);
                          setHireDate(new Date().toISOString().split('T')[0]);
                        }}
                        style={{
                          flex: 1,
                          minWidth: '80px',
                          padding: '10px',
                          backgroundColor: '#10B981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        ✅ Alta
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL DE EDICIÓN/CREACIÓN */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '24px',
            maxWidth: '400px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 16px 0' }}>
              {editingUser ? '✏️ Editar Usuario' : '➕ Nuevo Usuario'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Nombre</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Rol</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                >
                  <option value="employee">Empleado</option>
                  {(currentUser.role === 'admin' || currentUser.role === 'superadmin') && <option value="manager">Manager</option>}
                  {currentUser.role === 'superadmin' && <option value="admin">Admin</option>}
                  {currentUser.role === 'superadmin' && <option value="superadmin">Superadmin</option>}
                </select>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Hotel</label>
                <select
                  value={formData.propertyId}
                  onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                >
                  <option value="">Selecciona...</option>
                  {properties.map(p => <option key={p.id || p._id} value={p.id || p._id}>{p.name}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Departamento</label>
                <select
                  value={formData.departmentId}
                  onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                >
                  <option value="">Sin departamento</option>
                  {departments.map(d => <option key={d.id || d._id} value={d.id || d._id}>{d.name}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Días totales</label>
                <input
                  type="number"
                  value={formData.vacationDaysTotal}
                  onChange={(e) => setFormData({ ...formData, vacationDaysTotal: parseInt(e.target.value) })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#14B8A6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#6B7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
