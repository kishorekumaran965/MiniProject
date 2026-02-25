import { useEffect, useState } from 'react';
import { getAllUsers, deleteUser } from '../api/usersApi';
import { useAuth } from '../context/AuthContext';

const ROLE_BADGE = { FOUNDER: 'badge-purple', MENTOR: 'badge-green', INVESTOR: 'badge-yellow', ADMIN: 'badge-red' };

export default function UsersPage() {
    const { user: me } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        getAllUsers().then(r => setUsers(r.data)).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        if (id === me?.id) return alert("You can't delete yourself!");
        if (!confirm('Delete this user?')) return;
        await deleteUser(id);
        setUsers(p => p.filter(u => u.id !== id));
    };

    const filtered = users.filter(u =>
        u.email?.toLowerCase().includes(search.toLowerCase()) ||
        u.name?.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <h1>👥 User Management</h1>
                <p>View and manage all platform users</p>
            </div>

            <div className="stats-grid" style={{ marginBottom: 24 }}>
                {['FOUNDER', 'MENTOR', 'INVESTOR', 'ADMIN'].map(role => (
                    <div key={role} className="stat-card">
                        <span className="stat-value">{users.filter(u => u.role === role).length}</span>
                        <span className="stat-label">{role}s</span>
                    </div>
                ))}
            </div>

            <div style={{ marginBottom: 16 }}>
                <input
                    className="form-input"
                    placeholder="🔍 Search by name or email…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ maxWidth: 360 }}
                />
            </div>

            {filtered.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">👥</span><p>No users found.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
                        <tbody>
                            {filtered.map(u => (
                                <tr key={u.id}>
                                    <td>#{u.id}</td>
                                    <td><strong>{u.name || '—'}</strong></td>
                                    <td>{u.email}</td>
                                    <td><span className={`badge ${ROLE_BADGE[u.role] || 'badge-gray'}`}>{u.role}</span></td>
                                    <td>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
