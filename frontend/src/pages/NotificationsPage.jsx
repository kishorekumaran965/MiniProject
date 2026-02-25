import { useEffect, useState } from 'react';
import { getNotifications, markNotificationRead, markAllNotificationsRead } from '../api/notificationsApi';
import { useAuth } from '../context/AuthContext';

const TYPE_ICON = {
    INVESTMENT: '📈',
    FUNDING: '💰',
    MESSAGE: '💬',
    MENTOR: '🎓',
    STARTUP: '🚀',
    DEFAULT: '🔔',
};

export default function NotificationsPage() {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.id) return;
        getNotifications(user.id).then(r => setNotifications(r.data)).finally(() => setLoading(false));
    }, [user]);

    const handleRead = async (id) => {
        await markNotificationRead(id);
        setNotifications(p => p.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const handleReadAll = async () => {
        await markAllNotificationsRead(user.id);
        setNotifications(p => p.map(n => ({ ...n, read: true })));
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    const unread = notifications.filter(n => !n.read).length;

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h1>🔔 Notifications</h1>
                        <p>{unread > 0 ? `${unread} unread notification${unread > 1 ? 's' : ''}` : 'All caught up!'}</p>
                    </div>
                    {unread > 0 && (
                        <button className="btn btn-secondary" onClick={handleReadAll}>✓ Mark all read</button>
                    )}
                </div>
            </div>

            {notifications.length === 0 ? (
                <div className="empty-state">
                    <span className="empty-icon">🔔</span>
                    <p>No notifications yet.</p>
                </div>
            ) : (
                <div>
                    {notifications.map(n => (
                        <div
                            key={n.id}
                            className={`notification-item ${!n.read ? 'unread' : ''}`}
                            onClick={() => !n.read && handleRead(n.id)}
                            style={{ cursor: !n.read ? 'pointer' : 'default' }}
                        >
                            <span className="notification-icon">
                                {TYPE_ICON[n.type] || TYPE_ICON.DEFAULT}
                            </span>
                            <div className="notification-body">
                                <p>{n.message || n.content || 'Notification'}</p>
                                <div className="time">
                                    {n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}
                                    {!n.read && <span style={{ marginLeft: 8, color: 'var(--accent-light)', fontWeight: 600 }}>● NEW</span>}
                                </div>
                            </div>
                            {!n.read && (
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={e => { e.stopPropagation(); handleRead(n.id); }}
                                    style={{ flexShrink: 0 }}
                                >
                                    Mark read
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
