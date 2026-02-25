import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navConfig = {
    FOUNDER: [
        { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
        { to: '/startups', icon: '🚀', label: 'My Startups' },
        { to: '/funding-applications', icon: '💰', label: 'Funding Apps' },
        { to: '/mentors', icon: '🎓', label: 'Mentors' },
        { to: '/projects', icon: '🔬', label: 'Research' },
        { to: '/messages', icon: '💬', label: 'Messages' },
        { to: '/notifications', icon: '🔔', label: 'Notifications' },
    ],
    MENTOR: [
        { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
        { to: '/startups', icon: '🚀', label: 'Startups' },
        { to: '/mentors', icon: '🎓', label: 'Mentors' },
        { to: '/messages', icon: '💬', label: 'Messages' },
        { to: '/notifications', icon: '🔔', label: 'Notifications' },
    ],
    INVESTOR: [
        { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
        { to: '/startups', icon: '🚀', label: 'Startups' },
        { to: '/investments', icon: '📈', label: 'Investments' },
        { to: '/funding-applications', icon: '💰', label: 'Funding Apps' },
        { to: '/messages', icon: '💬', label: 'Messages' },
        { to: '/notifications', icon: '🔔', label: 'Notifications' },
    ],
    ADMIN: [
        { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
        { to: '/startups', icon: '🚀', label: 'Startups' },
        { to: '/mentors', icon: '🎓', label: 'Mentors' },
        { to: '/admin/mentors/pending', icon: '⏳', label: 'Pending Mentors' },
        { to: '/investments', icon: '📈', label: 'Investments' },
        { to: '/funding-applications', icon: '💰', label: 'Funding Apps' },
        { to: '/projects', icon: '🔬', label: 'Research' },
        { to: '/patents', icon: '📜', label: 'Patents' },
        { to: '/admin/users', icon: '👥', label: 'Users' },
        { to: '/messages', icon: '💬', label: 'Messages' },
        { to: '/notifications', icon: '🔔', label: 'Notifications' },
    ],
};

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    if (!user) return null;

    const links = navConfig[user.role] || [];
    const initials = user.email?.substring(0, 2).toUpperCase();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">V</div>
                <span>VentureHub</span>
            </div>

            <nav className="sidebar-nav">
                {links.map(({ to, icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        <span className="nav-icon">{icon}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="avatar">{initials}</div>
                    <div className="user-info">
                        <div className="user-email">{user.email}</div>
                        <div className={`user-role role-${user.role}`}>{user.role}</div>
                    </div>
                </div>
                <button className="btn btn-danger btn-sm" style={{ width: '100%', marginTop: 10 }} onClick={handleLogout}>
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
