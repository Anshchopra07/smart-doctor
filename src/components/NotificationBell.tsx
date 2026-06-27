import React, { useState } from 'react';
import { Bell, X, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationBell: React.FC = () => {
  const { notifications, markNotificationsRead } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleOpen = () => {
    setIsOpen(true);
    markNotificationsRead();
  };

  return (
    <>
      <button className="btn-icon" style={{ position: 'relative' }} onClick={handleOpen}>
        <Bell size={20} />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              width: '10px',
              height: '10px',
              backgroundColor: '#ef4444',
              borderRadius: '50%',
              border: '2px solid white'
            }}
          />
        )}
      </button>

      {isOpen && (
        <>
          <div className="notif-drawer-overlay" onClick={() => setIsOpen(false)} />
          <div className="notif-drawer">
            <div
              style={{
                padding: '20px 16px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={20} className="color-primary" /> Notifications
              </h3>
              <button className="btn-icon" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No notifications yet
                </div>
              ) : (
                notifications.map(notif => (
                  <div key={notif.id} className={`notif-item ${!notif.read ? 'unread' : ''}`}>
                    <div className="notif-text">{notif.text}</div>
                    <div className="notif-time">{notif.time}</div>
                  </div>
                ))
              )}
            </div>

            {notifications.length > 0 && (
              <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
                <button
                  className="btn btn-secondary"
                  style={{ display: 'flex', gap: '8px', width: '100%', fontSize: '13px' }}
                  onClick={markNotificationsRead}
                >
                  <CheckCheck size={16} /> Mark all as read
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};
