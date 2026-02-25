import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProjects, createProject, deleteProject } from '../api/researchApi';
import { useAuth } from '../context/AuthContext';

function CreateProjectModal({ onClose, onCreated }) {
    const { user } = useAuth();
    const [form, setForm] = useState({ title: '', description: '', researcherId: user?.id || '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await createProject({ ...form, researcherId: Number(form.researcherId) });
            onCreated(res.data); onClose();
        } catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setLoading(false); }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header"><h3>🔬 New Research Project</h3><button className="modal-close" onClick={onClose}>✕</button></div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && <div className="auth-error">⚠️ {error}</div>}
                        <div className="form-group"><label className="form-label">Title</label><input className="form-input" required value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Researcher User ID</label><input type="number" className="form-input" required value={form.researcherId} onChange={e => setForm(p => ({ ...p, researcherId: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function ResearchProjectsPage() {
    const { user } = useAuth();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        getAllProjects().then(r => setProjects(r.data)).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this project?')) return;
        await deleteProject(id);
        setProjects(p => p.filter(pr => pr.id !== id));
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div><h1>Research Projects</h1><p>Manage research and IP</p></div>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Project</button>
                </div>
            </div>

            {projects.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">🔬</span><p>No research projects yet.</p></div>
            ) : (
                <div className="grid-2">
                    {projects.map(p => (
                        <div key={p.id} className="card">
                            <div className="card-title">🔬 {p.title}</div>
                            <p className="card-sub" style={{ marginTop: 6 }}>{p.description || 'No description.'}</p>
                            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                                <Link to={`/projects/${p.id}`} className="btn btn-secondary btn-sm">View & Patents</Link>
                                {user?.role === 'ADMIN' && (
                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && <CreateProjectModal onClose={() => setShowModal(false)} onCreated={p => setProjects(prev => [p, ...prev])} />}
        </div>
    );
}
