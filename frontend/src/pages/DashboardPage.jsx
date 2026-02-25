import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserStartups } from '../api/usersApi';
import { getAllInvestments } from '../api/investmentsApi';
import { getAllApplications } from '../api/fundingApplicationsApi';
import { getAllProjects } from '../api/researchApi';
import { Link } from 'react-router-dom';

function DashboardContent({ role, user }) {
    const [startups, setStartups] = useState([]);
    const [investments, setInvestments] = useState([]);
    const [applications, setApplications] = useState([]);
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        if (user?.id) getAllProjects().then(r => setProjects(r.data)).catch(() => { });
        getAllInvestments().then(r => setInvestments(r.data)).catch(() => { });
        getAllApplications().then(r => setApplications(r.data)).catch(() => { });
        if (user?.id) getUserStartups(user.id).then(r => setStartups(r.data)).catch(() => { });
    }, [user]);

    const greetings = {
        FOUNDER: { emoji: '🚀', title: `Welcome, Founder!`, sub: "Manage your startups and connect with mentors." },
        MENTOR: { emoji: '🎓', title: `Welcome, Mentor!`, sub: "Guide startups and share your expertise." },
        INVESTOR: { emoji: '💼', title: `Welcome, Investor!`, sub: "Discover startups and track your investments." },
        ADMIN: { emoji: '⚡', title: `Welcome, Admin!`, sub: "Oversee the entire platform ecosystem." },
    };
    const g = greetings[role] || greetings.FOUNDER;

    return (
        <div>
            <div className="welcome-banner">
                <div>
                    <h2>{g.title}</h2>
                    <p>{g.sub}</p>
                    <p style={{ marginTop: 6, fontSize: 13, color: 'var(--accent-light)' }}>{user?.email}</p>
                </div>
                <div className="welcome-emoji">{g.emoji}</div>
            </div>

            <div className="stats-grid">
                {(role === 'FOUNDER' || role === 'ADMIN') && (
                    <div className="stat-card stat-accent-purple">
                        <span className="stat-icon">🚀</span>
                        <span className="stat-value">{startups.length}</span>
                        <span className="stat-label">Startups</span>
                    </div>
                )}
                <div className="stat-card stat-accent-green">
                    <span className="stat-icon">📈</span>
                    <span className="stat-value">{investments.length}</span>
                    <span className="stat-label">Investments</span>
                </div>
                <div className="stat-card stat-accent-yellow">
                    <span className="stat-icon">💰</span>
                    <span className="stat-value">{applications.length}</span>
                    <span className="stat-label">Funding Apps</span>
                </div>
                <div className="stat-card stat-accent-blue">
                    <span className="stat-icon">🔬</span>
                    <span className="stat-value">{projects.length}</span>
                    <span className="stat-label">Projects</span>
                </div>
            </div>

            <div className="section-header">
                <h2>Quick Actions</h2>
            </div>
            <div className="grid-3">
                {role === 'FOUNDER' && <>
                    <Link to="/startups" className="card" style={{ display: 'block', cursor: 'pointer' }}>
                        <div className="card-title">🚀 My Startups</div>
                        <div className="card-sub">View and manage your startups</div>
                    </Link>
                    <Link to="/funding-applications" className="card" style={{ display: 'block' }}>
                        <div className="card-title">💰 Apply for Funding</div>
                        <div className="card-sub">Submit and track funding applications</div>
                    </Link>
                    <Link to="/mentors" className="card" style={{ display: 'block' }}>
                        <div className="card-title">🎓 Find Mentors</div>
                        <div className="card-sub">Connect with expert mentors</div>
                    </Link>
                </>}
                {role === 'MENTOR' && <>
                    <Link to="/startups" className="card" style={{ display: 'block' }}>
                        <div className="card-title">🚀 Browse Startups</div>
                        <div className="card-sub">Discover startups you can mentor</div>
                    </Link>
                    <Link to="/messages" className="card" style={{ display: 'block' }}>
                        <div className="card-title">💬 Messages</div>
                        <div className="card-sub">Communicate with founders</div>
                    </Link>
                </>}
                {role === 'INVESTOR' && <>
                    <Link to="/startups" className="card" style={{ display: 'block' }}>
                        <div className="card-title">🚀 Browse Startups</div>
                        <div className="card-sub">Discover investment opportunities</div>
                    </Link>
                    <Link to="/investments" className="card" style={{ display: 'block' }}>
                        <div className="card-title">📈 My Investments</div>
                        <div className="card-sub">Track your portfolio</div>
                    </Link>
                    <Link to="/funding-applications" className="card" style={{ display: 'block' }}>
                        <div className="card-title">💰 Funding Applications</div>
                        <div className="card-sub">Review and manage funding requests</div>
                    </Link>
                </>}
                {role === 'ADMIN' && <>
                    <Link to="/admin/mentors/pending" className="card" style={{ display: 'block' }}>
                        <div className="card-title">⏳ Pending Mentors</div>
                        <div className="card-sub">Approve or reject mentor applications</div>
                    </Link>
                    <Link to="/admin/users" className="card" style={{ display: 'block' }}>
                        <div className="card-title">👥 Manage Users</div>
                        <div className="card-sub">View and administrate all users</div>
                    </Link>
                    <Link to="/startups" className="card" style={{ display: 'block' }}>
                        <div className="card-title">🚀 All Startups</div>
                        <div className="card-sub">View and manage all startups</div>
                    </Link>
                </>}
            </div>
        </div>
    );
}

export default function DashboardPage() {
    const { user } = useAuth();
    return <DashboardContent role={user?.role} user={user} />;
}
