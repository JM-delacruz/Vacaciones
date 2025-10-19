import { useEffect, useState } from 'react';
import { useStore } from '../stores/useStore';

export default function PropertyManagement() {
  const currentUser = useStore(state => state.currentUser);
  const properties = useStore(state => state.properties);
  const refreshProperties = useStore(state => state.refreshProperties);
  const addProperty = useStore(state => state.addProperty);
  const updateProperty = useStore(state => state.updateProperty);
  const deleteProperty = useStore(state => state.deleteProperty);

  const [showModal, setShowModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    island: '',
    municipality: '',
    holidays: {
      '2025': [],
      '2026': [],
      '2027': []
    }
  });

  useEffect(() => {
    refreshProperties();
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProperty) {
        await updateProperty(editingProperty.id || editingProperty._id, formData);
      } else {
        await addProperty(formData);
      }
      await refreshProperties();
      setShowModal(false);
      setEditingProperty(null);
      setFormData({
        name: '',
        location: '',
        island: '',
        municipality: '',
        holidays: { '2025': [], '2026': [], '2027': [] }
      });
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDelete = async (propertyId) => {
    if (confirm('¿Eliminar esta propiedad? Los usuarios asignados perderán su referencia.')) {
      try {
        await deleteProperty(propertyId);
        await refreshProperties();
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  };

  const openEdit = (property) => {
    setEditingProperty(property);
    setFormData({
      name: property.name,
      location: property.location,
      island: property.island,
      municipality: property.municipality,
      holidays: property.holidays
    });
    setShowModal(true);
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '22px', margin: 0, color: '#1F2937' }}>🏨 Propiedades</h1>
          <button
            onClick={() => {
              setEditingProperty(null);
              setFormData({
                name: '',
                location: '',
                island: '',
                municipality: '',
                holidays: { '2025': [], '2026': [], '2027': [] }
              });
              setShowModal(true);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#F59E0B',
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

        {properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            <p style={{ fontSize: '50px', margin: '0 0 10px 0' }}>🏨</p>
            <p style={{ margin: 0 }}>No hay propiedades</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {properties.map(property => {
              const propertyId = property.id || property._id;
              const holidays2025 = property.holidays?.['2025']?.length || 0;
              const holidays2026 = property.holidays?.['2026']?.length || 0;
              const holidays2027 = property.holidays?.['2027']?.length || 0;
              
              return (
                <div 
                  key={propertyId}
                  style={{
                    backgroundColor: '#F9FAFB',
                    border: '2px solid #E5E7EB',
                    borderRadius: '14px',
                    padding: '14px'
                  }}
                >
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 700 }}>{property.name}</h3>
                  <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#6B7280' }}>
                    📍 {property.location}
                  </p>
                  <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#6B7280' }}>
                    🏝️ {property.island} • {property.municipality}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ flex: 1, backgroundColor: '#EFF6FF', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                      <p style={{ margin: '0 0 2px 0', fontSize: '10px', color: '#1E40AF' }}>2025</p>
                      <p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#667eea' }}>{holidays2025}</p>
                    </div>
                    <div style={{ flex: 1, backgroundColor: '#EFF6FF', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                      <p style={{ margin: '0 0 2px 0', fontSize: '10px', color: '#1E40AF' }}>2026</p>
                      <p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#667eea' }}>{holidays2026}</p>
                    </div>
                    <div style={{ flex: 1, backgroundColor: '#EFF6FF', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                      <p style={{ margin: '0 0 2px 0', fontSize: '10px', color: '#1E40AF' }}>2027</p>
                      <p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#667eea' }}>{holidays2027}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => openEdit(property)}
                      style={{
                        flex: 1,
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
                      onClick={() => handleDelete(propertyId)}
                      style={{
                        flex: 1,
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
                      🗑️ Eliminar
                    </button>
                  </div>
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
            maxWidth: '400px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 16px 0' }}>
              {editingProperty ? '✏️ Editar Propiedad' : '➕ Nueva Propiedad'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Nombre del Hotel</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej: Hotel Elba Lanzarote"
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Ubicación</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Ej: Yaiza, Lanzarote"
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Isla</label>
                <select
                  value={formData.island}
                  onChange={(e) => setFormData({ ...formData, island: e.target.value })}
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                >
                  <option value="">Selecciona...</option>
                  <option value="Lanzarote">Lanzarote</option>
                  <option value="Fuerteventura">Fuerteventura</option>
                  <option value="Gran Canaria">Gran Canaria</option>
                  <option value="Tenerife">Tenerife</option>
                  <option value="La Palma">La Palma</option>
                  <option value="La Gomera">La Gomera</option>
                  <option value="El Hierro">El Hierro</option>
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Municipio</label>
                <input
                  type="text"
                  value={formData.municipality}
                  onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                  placeholder="Ej: Yaiza"
                  required
                  style={{ width: '100%', padding: '8px', border: '2px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ backgroundColor: '#FEF3C7', padding: '12px', borderRadius: '10px', marginBottom: '16px' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600, color: '#92400E' }}>
                  ⚠️ Configuración de Festivos
                </p>
                <p style={{ margin: 0, fontSize: '11px', color: '#92400E' }}>
                  Los festivos deben configurarse manualmente en la base de datos por ahora.
                  Contacta al administrador del sistema.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#F59E0B',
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
