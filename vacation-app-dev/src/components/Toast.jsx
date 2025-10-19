import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const configs = {
    success: {
      icon: CheckCircle,
      bg: '#10B981',
      color: '#FFFFFF'
    },
    error: {
      icon: XCircle,
      bg: '#EF4444',
      color: '#FFFFFF'
    },
    warning: {
      icon: AlertCircle,
      bg: '#F59E0B',
      color: '#FFFFFF'
    },
    info: {
      icon: Info,
      bg: '#3B82F6',
      color: '#FFFFFF'
    }
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div style={{
      position: 'fixed',
      top: '80px',
      right: '16px',
      backgroundColor: config.bg,
      color: config.color,
      padding: '16px 20px',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      minWidth: '300px',
      maxWidth: '90vw',
      zIndex: 9999,
      animation: isExiting ? 'slideOut 0.3s ease-out' : 'slideIn 0.3s ease-out',
    }}>
      <Icon style={{ width: '24px', height: '24px', flexShrink: 0 }} />
      <p style={{ margin: 0, fontSize: '14px', fontWeight: 500, flex: 1 }}>{message}</p>
      <button
        onClick={() => {
          setIsExiting(true);
          setTimeout(() => {
            setIsVisible(false);
            onClose?.();
          }, 300);
        }}
        style={{
          background: 'none',
          border: 'none',
          color: config.color,
          cursor: 'pointer',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          opacity: 0.8
        }}
      >
        <X style={{ width: '18px', height: '18px' }} />
      </button>
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Hook personalizado para usar toasts
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const ToastContainer = () => (
    <>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </>
  );

  return { showToast, ToastContainer };
}
