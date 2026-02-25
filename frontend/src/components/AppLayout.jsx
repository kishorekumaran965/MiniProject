import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const pageTitles = {
    '/dashboard': 'Dashboard',
    '/startups': 'Startups',
    '/mentors': 'Mentors',
    '/investments': 'Investments',
    '/funding-applications': 'Funding Applications',
    '/projects': 'Research Projects',
    '/patents': 'Patents',
    '/messages': 'Messages',
    '/notifications': 'Notifications',
    '/admin/users': 'User Management',
    '/admin/mentors/pending': 'Pending Mentor Approvals',
};

export default function AppLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const title = pageTitles[location.pathname] ?? 'VentureHub';

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <header className="topbar">
                    <div className="topbar-title">{title}</div>
                    <div className="topbar-actions">
                        <button className="topbar-icon-btn" onClick={() => navigate('/notifications')} title="Notifications">
                            🔔
                        </button>
                        <button className="topbar-icon-btn" onClick={() => navigate('/messages')} title="Messages">
                            💬
                        </button>
                        <button className="logout-btn" onClick={() => { logout(); navigate('/login'); }}>
                            Sign Out
                        </button>
                    </div>
                </header>
                <div className="page-content fade-in">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
