import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

export default function ConfirmDialog({ 
  show, 
  title, 
  message, 
  type = 'warning', // 'warning', 'danger', 'success', 'info'
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm, 
  onCancel 
}) {
  if (!show) return null;

  const configs = {
    warning: {
      icon: AlertTriangle,
      color: '#F59E0B',
      bgColor: '#FEF3C7',
      buttonBg: '#F59E0B'
    },
    danger: {
      icon: XCircle,
      color: '#EF4444',
      bgColor: '#FEE2E2',
      buttonBg: '#EF4444'
    },
    success: {
      icon: CheckCircle,
      color: '#10B981',
      bgColor: '#D1FAE5',
      buttonBg: '#10B981'
    },
    info: {
      icon: Info,
      color: '#3B82F6',
      bgColor: '#DBEAFE',
      buttonBg: '#3B82F6'
    }
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 9999,
        animation: 'fadeIn 0.2s ease-out'
      }}
      onClick={onCancel}
    >
      <div 
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          maxWidth: '400px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          animation: 'scaleIn 0.2s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: config.bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Icon style={{ width: '32px', height: '32px', color: config.color }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#111827',
              margin: '0 0 8px 0'
            }}>
              {title}
            </h2>
            <p style={{
              fontSize: '14px',
              color: '#6B7280',
              margin: 0,
              lineHeight: '1.5'
            }}>
              {message}
            </p>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            width: '100%',
            marginTop: '8px'
          }}>
            <button
              onClick={onCancel}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: '#F3F4F6',
                color: '#6B7280',
                border: 'none',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: config.buttonBg,
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
