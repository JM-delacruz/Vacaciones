import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function PositionManagement() {
  const currentUser = useStore(state => state.currentUser);
  const positions = useStore(state => state.positions);
  const refreshPositions = useStore(state => state.refreshPositions);
  const addPosition = useStore(state => state.addPosition);
  const updatePosition = useStore(state => state.updatePosition);
  const deletePosition = useStore(state => state.deletePosition);

  const [showModal, setShowModal] = useState(false);
  const [editingPosition, setEditingPosition] = useState(null);
  const [expandedDepartments, setExpandedDepartments] = useState({});
  const [formData, setFormData] = useState({
    department: '',
    name: '',
    level: 1,
    permissions: {
      canApproveVacations: false,
      canManageTeam: false,
      canViewReports: false,
      canRegisterSickLeave: false,
      canManageSchedule: false,
      scope: 'self'
    }
  });

  useEffect(() => {
    refreshPositions();
  }, []);

  if (currentUser?.role !== 'superadmin') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '40px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ fontSize: '20px', margin: '0 0 8px 0' }}>Acceso Denegado</h2>
          <p style={{ margin: '0 0 20px 0', color: '#6B7280' }}>Solo superadministradores pueden acceder</p>
          <button
            onClick={() => { window.location.hash = ''; window.location.reload(); }}
            style={{ padding: '10px 20px', backgroundColor: '#14B8A6', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 600 }}
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  const departments = [...new Set(positions.map(p => p.department))].sort();

  const toggleDepartment = (dept) => {
    setExpandedDepartments(prev => ({
      ...prev,
      [dept]: !prev[dept]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPosition) {
        await updatePosition(editingPosition.id || editingPosition._id, formData);
      } else {
        await addPosition(formData);
      }
      await refreshPositions();
      setShowModal(false);
      setEditingPosition(null);
      resetForm();
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDelete = async (positionId) => {
    if (confirm('¿Eliminar esta posición? Los usuarios con esta posición perderán su referencia.')) {
      try {
        await deletePosition(positionId);
        await refreshPositions();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  const openEdit = (position) => {
    setEditingPosition(position);
    setFormData({
      department: position.department,
      name: position.name,
      level: position.level,
      permissions: position.permissions || {
        canApproveVacations: false,
        canManageTeam: false,
        canViewReports: false,
        canRegisterSickLeave: false,
        canManageSchedule: false,
        scope: 'self'
      }
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      department: '',
      name: '',
      level: 1,
      permissions: {
        canApproveVacations: false,
        canManageTeam: false,
        canViewReports: false,
        canRegisterSickLeave: false,
        canManageSchedule: false,
        scope: 'self'
      }
    });
  };

  const getLevelColor = (level) => {
    if (level <= 2) return '#DC2626'; // Rojo para jefes
    if (level === 3) return '#F59E0B'; // Naranja para mandos intermedios
    return '#10B981'; // Verde para empleados
  };

  const getScopeLabel = (scope) => {
    if (scope === 'department') return '🏢 Departamento';
    if (scope === 'property') return '🏨 Hotel';
    return '👤 Personal';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)', padding: '12px' }}>
      <button 
        onClick={() => { window.location.hash = ''; window.location.reload(); }} 
        style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
      >
        ← Volver
      </button>

      <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '22px', margin: 0, color: '#1F2937' }}>🎖️ Posiciones</h1>
          <button
            onClick={() => {
              setEditingPosition(null);
              resetForm();
              setShowModal(true);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#8B5CF6',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            + Nueva
          </button>
        </div>

        {departments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            <p style={{ fontSize: '50px', margin: '0 0 10px 0' }}>🎖️</p>
            <p style={{ margin: 0 }}>No hay posiciones</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {departments.map(dept => {
              const deptPositions = positions
                .filter(p => p.department === dept)
                .sort((a, b) => a.level - b.level);
              const isExpanded = expandedDepartments[dept];

              return (
                <div key={dept} style={{ backgroundColor: '#F9FAFB', borderRadius: '12px', overflow: 'hidden', border: '2px solid #E5E7EB' }}>
                  <div
                    onClick={() => toggleDepartment(dept)}
                    style={{
                      padding: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: isExpanded ? '#EEF2FF' : '#F9FAFB'
                    }}
                  >
                    <div>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>🏢 {dept}</h3>
                      <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#6B7280' }}>
                        {deptPositions.length} {deptPositions.length === 1 ? 'posición' : 'posiciones'}
                      </p>
                    </div>
                    <span style={{ fontSize: '20px' }}>{isExpanded ? '▼' : '▶'}</span>
                  </div>

                  {isExpanded && (
                    <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {deptPositions.map(position => {
                        const positionId = position.id || position._id;
                        
                        return (
                          <div
                            key={positionId}
                            style={{
                              backgroundColor: 'white',
                              border: '2px solid #E5E7EB',
                              borderRadius: '10px',
                              padding: '12px'
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                              <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: 700 }}>{position.name}</h4>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                  <span style={{
                                    display: 'inline-block',
                                    padding: '4px 8px',
                                    backgroundColor: getLevelColor(position.level),
                                    color: 'white',
                                    borderRadius: '8px',
                                    fontSize: '11px',
                                    fontWeight: 600
                                  }}>
                                    Nivel {position.level}
                                  </span>
                                  <span style={{
                                    display: 'inline-block',
                                    padding: '4px 8px',
                                    backgroundColor: '#EFF6FF',
                                    color: '#1E40AF',
                                    borderRadius: '8px',
                                    fontSize: '11px',
                                    fontWeight: 600
                                  }}>
                                    {getScopeLabel(position.permissions?.scope)}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {position.permissions && (
                              <div style={{ marginBottom: '8px', padding: '8px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
                                <p style={{ margin: '0 0 6px 0', fontSize: '11px', fontWeight: 600, color: '#6B7280' }}>Permisos:</p>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                  {position.permissions.canApproveVacations && (
                                    <span style={{ fontSize: '11px', backgroundColor: '#D1FAE5', color: '#065F46', padding: '3px 6px', borderRadius: '6px' }}>
                                      ✅ Aprobar vacaciones
                                    </span>
                                  )}
                                  {position.permissions.canManageTeam && (
                                    <span style={{ fontSize: '11px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '3px 6px', borderRadius: '6px' }}>
                                      👥 Gestionar equipo
                                    </span>
                                  )}
                                  {position.permissions.canViewReports && (
                                    <span style={{ fontSize: '11px', backgroundColor: '#FEF3C7', color: '#92400E', padding: '3px 6px', borderRadius: '6px' }}>
                                      📊 Ver reportes
                                    </span>
                                  )}
                                  {position.permissions.canRegisterSickLeave && (
                                    <span style={{ fontSize: '11px', backgroundColor: '#FCE7F3', color: '#9F1239', padding: '3px 6px', borderRadius: '6px' }}>
                                      🏥 Registrar bajas
                                    </span>
                                  )}
                                  {position.permissions.canManageSchedule && (
                                    <span style={{ fontSize: '11px', backgroundColor: '#E0E7FF', color: '#3730A3', padding: '3px 6px', borderRadius: '6px' }}>
                                      📅 Gestionar horarios
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button
                                onClick={() => openEdit(position)}
                                style={{
                                  flex: 1,
                                  padding: '8px',
                                  backgroundColor: '#3B82F6',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '8px',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  cursor: 'pointer'
                                }}
                              >
                                ✏️ Editar
                              </button>
                              <button
                                onClick={() => handleDelete(positionId)}
                                style={{
                                  flex: 1,
                                  padding: '8px',
                                  backgroundColor: '#EF4444',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '8px',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  cursor: 'pointer'
                                }}
                              >
                                🗑️ Eliminar
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL */}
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
            maxWidth: '450px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 16px 0' }}>
              {editingPosition ? '✏️ Editar Posición' : '➕ Nueva Posición'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Departamento</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="Ej: Cocina, Sala, Recepción..."
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Nombre de la Posición</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej: Jefe/a de Cocina"
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                  Nivel Jerárquico (1 = más alto)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Permisos</label>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.permissions.canApproveVacations}
                      onChange={(e) => setFormData({
                        ...formData,
                        permissions: { ...formData.permissions, canApproveVacations: e.target.checked }
                      })}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ fontSize: '13px' }}>✅ Aprobar vacaciones</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.permissions.canManageTeam}
                      onChange={(e) => setFormData({
                        ...formData,
                        permissions: { ...formData.permissions, canManageTeam: e.target.checked }
                      })}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ fontSize: '13px' }}>👥 Gestionar equipo</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.permissions.canViewReports}
                      onChange={(e) => setFormData({
                        ...formData,
                        permissions: { ...formData.permissions, canViewReports: e.target.checked }
                      })}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ fontSize: '13px' }}>📊 Ver reportes</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.permissions.canRegisterSickLeave}
                      onChange={(e) => setFormData({
                        ...formData,
                        permissions: { ...formData.permissions, canRegisterSickLeave: e.target.checked }
                      })}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ fontSize: '13px' }}>🏥 Registrar bajas</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.permissions.canManageSchedule}
                      onChange={(e) => setFormData({
                        ...formData,
                        permissions: { ...formData.permissions, canManageSchedule: e.target.checked }
                      })}
                      style={{ width: '16px', height: '16px' }}
                    />
                    <span style={{ fontSize: '13px' }}>📅 Gestionar horarios</span>
                  </label>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Alcance</label>
                <select
                  value={formData.permissions.scope}
                  onChange={(e) => setFormData({
                    ...formData,
                    permissions: { ...formData.permissions, scope: e.target.value }
                  })}
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                >
                  <option value="self">👤 Personal (solo sus datos)</option>
                  <option value="department">🏢 Departamento (todo su departamento)</option>
                  <option value="property">🏨 Hotel (toda la propiedad)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#8B5CF6',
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
