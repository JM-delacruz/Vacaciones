import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import { useStore } from '../stores/useStore';

export default function NotificationBell() {
  const currentUser = useStore(state => state.currentUser);
  const notifications = useStore(state => state.notifications);
  const markAsRead = useStore(state => state.markNotificationAsRead);
  const [showPanel, setShowPanel] = useState(false);

  const myNotifications = notifications.filter(n => n.userId === currentUser.id);
  const unreadCount = myNotifications.filter(n => !n.read).length;

  return (
    <>
      <button 
        onClick={() => setShowPanel(!showPanel)} 
        style={{ position: 'relative', padding: '8px', backgroundColor: '#F3F4F6', borderRadius: '10px', border: 'none', cursor: 'pointer' }}
      >
        <Bell style={{ width: '20px', height: '20px', color: '#374151' }} />
        {unreadCount > 0 && (
          <span style={{ position: 'absolute', top: '4px', right: '4px', backgroundColor: '#EF4444', color: 'white', fontSize: '10px', fontWeight: 'bold', borderRadius: '9999px', padding: '2px 6px', minWidth: '18px', textAlign: 'center' }}>
            {unreadCount}
          </span>
        )}
      </button>

      {showPanel && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 50 }} onClick={() => setShowPanel(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', top: '64px', right: '16px', left: '16px', maxWidth: '400px', marginLeft: 'auto', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', maxHeight: 'calc(100vh - 80px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', margin: 0 }}>Notificaciones</h3>
              <button onClick={() => setShowPanel(false)} style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}>
                <X style={{ width: '20px', height: '20px', color: '#6B7280' }} />
              </button>
            </div>

            <div style={{ overflowY: 'auto', flex: 1 }}>
              {myNotifications.length === 0 ? (
                <div style={{ padding: '32px', textAlign: 'center' }}>
                  <Bell style={{ width: '48px', height: '48px', color: '#D1D5DB', margin: '0 auto 8px' }} />
                  <p style={{ fontSize: '14px', color: '#6B7280', margin: 0 }}>No hay notificaciones</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {myNotifications.map(n => (
                    <div 
                      key={n.id} 
                      onClick={() => { markAsRead(n.id); setShowPanel(false); }}
                      style={{ 
                        padding: '16px', 
                        borderBottom: '1px solid #F3F4F6', 
                        backgroundColor: n.read ? 'white' : '#EFF6FF',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      <p style={{ 
                        fontSize: '14px', 
                        color: '#111827', 
                        marginBottom: '8px', 
                        fontWeight: n.read ? 'normal' : 'bold',
                        margin: '0 0 8px 0',
                        wordWrap: 'break-word',
                        lineHeight: '1.5'
                      }}>
                        {n.message}
                      </p>
                      <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                        {new Date(n.createdAt).toLocaleString('es-ES')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
