import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function DepartmentManagement() {
  const departments = useStore(state => state.departments);
  const users = useStore(state => state.users);
  const refreshDepartments = useStore(state => state.refreshDepartments);
  const refreshUsers = useStore(state => state.refreshUsers);
  const addDepartment = useStore(state => state.addDepartment);
  const updateDepartment = useStore(state => state.updateDepartment);
  const deleteDepartment = useStore(state => state.deleteDepartment);

  const [showModal, setShowModal] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    managerId: ''
  });

  useEffect(() => {
    refreshDepartments();
    refreshUsers();
  }, []);

  const managers = users.filter(u => u.role === 'manager' || u.role === 'admin' || u.role === 'superadmin');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDept) {
        await updateDepartment(editingDept.id, formData);
      } else {
        await addDepartment(formData);
      }
      await refreshDepartments();
      setShowModal(false);
      setEditingDept(null);
      setFormData({ name: '', managerId: '' });
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleEdit = (dept) => {
    setEditingDept(dept);
    setFormData({
      name: dept.name,
      managerId: dept.managerId || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (deptId) => {
    if (confirm('¿Eliminar este departamento?')) {
      try {
        await deleteDepartment(deptId);
        await refreshDepartments();
        await refreshUsers();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 style={{ fontSize: '22px', margin: 0, color: '#1F2937' }}>🏢 Departamentos</h1>
          <button
            onClick={() => {
              setEditingDept(null);
              setFormData({ name: '', managerId: '' });
              setShowModal(true);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#F59E0B',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            ➕ Nuevo
          </button>
        </div>

        {/* LISTA */}
        <div style={{ display: 'grid', gap: '14px' }}>
          {departments.map(dept => {
            const manager = users.find(u => u.id === dept.managerId);
            const deptUsers = users.filter(u => u.departmentId === dept.id);

            return (
              <div 
                key={dept.id}
                style={{
                  backgroundColor: '#F9FAFB',
                  border: '2px solid #E5E7EB',
                  borderRadius: '14px',
                  padding: '16px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: '#1F2937' }}>
                      🏢 {dept.name}
                    </h3>
                    {manager ? (
                      <p style={{ margin: '0', fontSize: '13px', color: '#6B7280' }}>
                        👔 Manager: <strong>{manager.name}</strong>
                      </p>
                    ) : (
                      <p style={{ margin: '0', fontSize: '13px', color: '#DC2626' }}>
                        ⚠️ Sin manager
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => handleEdit(dept)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#3B82F6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 600
                      }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(dept.id)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#EF4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 600
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div style={{
                  backgroundColor: 'white',
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid #E5E7EB'
                }}>
                  <p style={{ margin: '0 0 8px 0', fontSize: '13px', fontWeight: 600, color: '#1F2937' }}>
                    👥 Empleados ({deptUsers.length}):
                  </p>
                  {deptUsers.length > 0 ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {deptUsers.map(user => (
                        <span 
                          key={user.id}
                          style={{
                            padding: '4px 10px',
                            backgroundColor: '#EFF6FF',
                            color: '#1E40AF',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 600
                          }}
                        >
                          {user.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>
                      Sin empleados
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '24px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <h2 style={{ margin: '0 0 16px 0', fontSize: '20px' }}>
              {editingDept ? '✏️ Editar' : '➕ Nuevo'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px' }}>
                  Nombre
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ej: Recepción, Cocina..."
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #E5E7EB',
                    borderRadius: '10px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px' }}>
                  Manager
                </label>
                <select
                  value={formData.managerId}
                  onChange={(e) => setFormData({...formData, managerId: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #E5E7EB',
                    borderRadius: '10px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Sin manager</option>
                  {managers.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.role})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: '#F59E0B',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {editingDept ? 'Guardar' : 'Crear'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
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
