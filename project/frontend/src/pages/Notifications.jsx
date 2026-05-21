import { useMutation, useQuery } from '@apollo/client';
import { Bell, BellRing, Check, CheckCircle2, Clock, Info, Siren, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  MARK_NOTIFICATION_READ_MUTATION,
  NOTIFICATIONS_QUERY
} from '../graphql/operations.js';
import { getSocket } from '../services/socket.js';

const typeIcons = {
  info: BellRing,
  warning: Siren,
  critical: Siren
};

const formatTime = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return d.toLocaleDateString();
};

export const Notifications = () => {
  const { data, refetch } = useQuery(NOTIFICATIONS_QUERY);
  const [markRead] = useMutation(MARK_NOTIFICATION_READ_MUTATION);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => setNotifications(data?.notifications || []), [data]);

  useEffect(() => {
    const socket = getSocket();
    socket.on('notification:created', (notification) =>
      setNotifications((current) => [notification, ...current])
    );
    socket.on('notification:read', (notification) =>
      setNotifications((current) =>
        current.map((item) =>
          String(item.id) === String(notification.id) ? notification : item
        )
      )
    );
    return () => {
      socket.off('notification:created');
      socket.off('notification:read');
    };
  }, []);

  const read = async (id) => {
    try {
      await markRead({ variables: { id } });
      refetch();
    } catch {
      // apollo handles
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Notifications</h1>
          <p>
            Real-time operational alerts from incidents, congestion and road closures ·{' '}
            <span className="live-indicator">
              <span className="live-dot" />
              LIVE
            </span>
          </p>
        </div>
        <div className="page-header-actions">
          <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            {unreadCount} unread
          </span>
        </div>
      </header>

      <section className="notification-list">
        {notifications.length === 0 && (
          <div className="card" style={{ padding: '48px' }}>
            <div className="empty-state">
              <Bell size={48} />
              <p>No notifications yet. Alerts will appear here in real-time.</p>
            </div>
          </div>
        )}
        {notifications.map((notification) => {
          const Icon = typeIcons[notification.type] || BellRing;
          return (
            <article
              key={notification.id}
              className={`notification-item ${notification.type.toLowerCase()} ${notification.isRead ? 'read' : ''}`}
              style={{ animationDelay: '0ms' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                <Icon
                  size={20}
                  style={{
                    color: notification.isRead ? 'var(--text-muted)' : undefined,
                    flexShrink: 0
                  }}
                />
                <div>
                  <strong>{notification.title}</strong>
                  <span>{notification.message}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                <span className="notification-time">
                  <Clock size={12} style={{ marginRight: 3, verticalAlign: 'middle' }} />
                  {formatTime(notification.createdAt)}
                </span>
                {!notification.isRead ? (
                  <button
                    className="mark-read-btn"
                    type="button"
                    onClick={() => read(notification.id)}
                    title="Mark as read"
                    aria-label="Mark as read"
                  >
                    <Check size={16} />
                  </button>
                ) : (
                  <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0 }} />
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};