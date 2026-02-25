import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById, getProjectPatents } from '../api/researchApi';
import { createPatent } from '../api/patentsApi';

function AddPatentModal({ projectId, onClose, onCreated }) {
    const [form, setForm] = useState({ title: '', patentNumber: '', filingDate: '', researchProjectId: projectId });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await createPatent({ ...form, researchProjectId: Number(form.researchProjectId) });
            onCreated(res.data); onClose();
        } catch (err) { alert('Failed: ' + err.message); }
        finally { setLoading(false); }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header"><h3>📜 Add Patent</h3><button className="modal-close" onClick={onClose}>✕</button></div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group"><label className="form-label">Patent Title</label><input className="form-input" required value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Patent Number</label><input className="form-input" value={form.patentNumber} onChange={e => setForm(p => ({ ...p, patentNumber: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Filing Date</label><input type="date" className="form-input" value={form.filingDate} onChange={e => setForm(p => ({ ...p, filingDate: e.target.value }))} /></div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving…' : 'Add Patent'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function ResearchProjectDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [patents, setPatents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        Promise.all([getProjectById(id), getProjectPatents(id)])
            .then(([p, pts]) => { setProject(p.data); setPatents(pts.data); })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
    if (!project) return <div className="empty-state"><p>Project not found.</p></div>;

    return (
        <div>
            <div className="page-header">
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/projects')}>← Back</button>
                <h1 style={{ marginTop: 12 }}>🔬 {project.title}</h1>
                <p style={{ marginTop: 6, color: 'var(--text-secondary)' }}>{project.description}</p>
            </div>

            <div className="section-header" style={{ marginTop: 28 }}>
                <h2>📜 Patents ({patents.length})</h2>
                <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Add Patent</button>
            </div>

            {patents.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">📜</span><p>No patents yet.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Title</th><th>Patent #</th><th>Filing Date</th></tr></thead>
                        <tbody>
                            {patents.map(pt => (
                                <tr key={pt.id}>
                                    <td>#{pt.id}</td>
                                    <td><strong>{pt.title}</strong></td>
                                    <td>{pt.patentNumber || '—'}</td>
                                    <td>{pt.filingDate ? new Date(pt.filingDate).toLocaleDateString() : '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && <AddPatentModal projectId={id} onClose={() => setShowModal(false)} onCreated={p => setPatents(prev => [...prev, p])} />}
        </div>
    );
}
