import { useState } from 'react';
import { useStore } from '../stores/useStore';

export default function ChangePassword() {
  const currentUser = useStore(state => state.currentUser);
  const changePassword = useStore(state => state.changePassword);
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword) {
      setError('Debes ingresar tu contraseña actual');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (newPassword.length < 6) {
      setError('La contraseña debe tener mínimo 6 caracteres');
      return;
    }

    if (currentPassword === newPassword) {
      setError('La nueva contraseña debe ser diferente a la actual');
      return;
    }

    try {
      await changePassword(currentUser._id, currentPassword, newPassword);

      setSuccess('¡Contraseña cambiada exitosamente!');
      setTimeout(() => {
        window.location.hash = '';
        window.location.reload();
      }, 1500);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '400px', width: '100%' }}>
        {!currentUser?.mustChangePassword && (
          <button 
            onClick={() => { window.location.hash = ''; window.location.reload(); }} 
            style={{ padding: '8px 16px', backgroundColor: 'white', border: 'none', borderRadius: '8px', marginBottom: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}
          >
            ← Volver
          </button>
        )}

        <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>🔒</div>
            <h1 style={{ fontSize: '22px', margin: '0 0 8px 0', color: '#1F2937' }}>
              Cambiar Contraseña
            </h1>
            {currentUser?.mustChangePassword && (
              <p style={{ color: '#DC2626', margin: 0, fontSize: '13px', fontWeight: 600 }}>
                ⚠️ Debes cambiar tu contraseña
              </p>
            )}
          </div>

          {error && (
            <div style={{ backgroundColor: '#FEE2E2', borderRadius: '10px', padding: '12px', marginBottom: '14px' }}>
              <p style={{ color: '#DC2626', margin: 0, fontSize: '13px' }}>❌ {error}</p>
            </div>
          )}

          {success && (
            <div style={{ backgroundColor: '#D1FAE5', borderRadius: '10px', padding: '12px', marginBottom: '14px' }}>
              <p style={{ color: '#059669', margin: 0, fontSize: '13px' }}>✅ {success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#374151' }}>
                Contraseña Actual
              </label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Tu contraseña actual"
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

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#374151' }}>
                Nueva Contraseña
              </label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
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

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#374151' }}>
                Confirmar Contraseña
              </label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repite la contraseña"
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

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: '13px', color: '#6B7280' }}>
                <input
                  type="checkbox"
                  checked={showPasswords}
                  onChange={(e) => setShowPasswords(e.target.checked)}
                  style={{ marginRight: '6px', width: '16px', height: '16px', cursor: 'pointer' }}
                />
                Mostrar contraseñas
              </label>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#8B5CF6',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)'
              }}
            >
              Cambiar Contraseña
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
