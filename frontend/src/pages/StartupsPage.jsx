import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllStartups, createStartup, deleteStartup } from '../api/startupsApi';
import { useAuth } from '../context/AuthContext';

function CreateStartupModal({ onClose, onCreated }) {
    const { user } = useAuth();
    const [form, setForm] = useState({ name: '', description: '', industry: '', founderId: user?.id || '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await createStartup({ ...form, founderId: Number(form.founderId) });
            onCreated(res.data);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create startup');
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <h3>🚀 New Startup</h3>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && <div className="auth-error">⚠️ {error}</div>}
                        <div className="form-group">
                            <label className="form-label">Startup Name</label>
                            <input className="form-input" required placeholder="e.g. TechNova AI" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Industry</label>
                            <input className="form-input" placeholder="e.g. FinTech, HealthTech" value={form.industry} onChange={e => setForm(p => ({ ...p, industry: e.target.value }))} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea className="form-textarea" placeholder="What does your startup do?" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Founder User ID</label>
                            <input type="number" className="form-input" required value={form.founderId} onChange={e => setForm(p => ({ ...p, founderId: e.target.value }))} />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating…' : 'Create Startup'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function StartupsPage() {
    const { user } = useAuth();
    const [startups, setStartups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        getAllStartups().then(r => setStartups(r.data)).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this startup?')) return;
        await deleteStartup(id);
        setStartups(p => p.filter(s => s.id !== id));
    };

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h1>Startups</h1>
                        <p>Browse and manage startup profiles</p>
                    </div>
                    {(user?.role === 'FOUNDER' || user?.role === 'ADMIN') && (
                        <button id="create-startup-btn" className="btn btn-primary" onClick={() => setShowModal(true)}>
                            + New Startup
                        </button>
                    )}
                </div>
            </div>

            {loading ? <div className="loading-screen"><div className="spinner" /></div> : (
                startups.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🚀</div>
                        <p>No startups found</p>
                    </div>
                ) : (
                    <div className="grid-2">
                        {startups.map(s => (
                            <div key={s.id} className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div className="card-title">{s.name}</div>
                                        {s.industry && <span className="badge badge-purple" style={{ marginTop: 6 }}>{s.industry}</span>}
                                        <p className="card-sub" style={{ marginTop: 8 }}>{s.description || 'No description provided.'}</p>
                                        {s.mentorName && <p style={{ marginTop: 8, fontSize: 13, color: 'var(--success)' }}>🎓 Mentor: {s.mentorName}</p>}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                                    <Link to={`/startups/${s.id}`} className="btn btn-secondary btn-sm">View Details</Link>
                                    {user?.role === 'ADMIN' && (
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )
            )}

            {showModal && (
                <CreateStartupModal
                    onClose={() => setShowModal(false)}
                    onCreated={s => setStartups(p => [s, ...p])}
                />
            )}
        </div>
    );
}
