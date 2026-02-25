import { useEffect, useState } from 'react';
import { getAllPatents, createPatent, deletePatent } from '../api/patentsApi';
import { useAuth } from '../context/AuthContext';

function CreatePatentModal({ onClose, onCreated }) {
    const [form, setForm] = useState({ title: '', patentNumber: '', filingDate: '', researchProjectId: '' });
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await createPatent({ ...form, researchProjectId: Number(form.researchProjectId) });
            onCreated(res.data); onClose();
        } catch (err) { alert('Failed'); } finally { setLoading(false); }
    };
    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header"><h3>📜 New Patent</h3><button className="modal-close" onClick={onClose}>✕</button></div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group"><label className="form-label">Title</label><input className="form-input" required value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Patent Number</label><input className="form-input" value={form.patentNumber} onChange={e => setForm(p => ({ ...p, patentNumber: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Research Project ID</label><input type="number" className="form-input" required value={form.researchProjectId} onChange={e => setForm(p => ({ ...p, researchProjectId: e.target.value }))} /></div>
                        <div className="form-group"><label className="form-label">Filing Date</label><input type="date" className="form-input" value={form.filingDate} onChange={e => setForm(p => ({ ...p, filingDate: e.target.value }))} /></div>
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

export default function PatentsPage() {
    const { user } = useAuth();
    const [patents, setPatents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        getAllPatents().then(r => setPatents(r.data)).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this patent?')) return;
        await deletePatent(id);
        setPatents(p => p.filter(pt => pt.id !== id));
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div><h1>Patents</h1><p>All intellectual property records</p></div>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Patent</button>
                </div>
            </div>

            {patents.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">📜</span><p>No patents found.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Title</th><th>Patent #</th><th>Project ID</th><th>Filing Date</th><th></th></tr></thead>
                        <tbody>
                            {patents.map(pt => (
                                <tr key={pt.id}>
                                    <td>#{pt.id}</td>
                                    <td><strong>{pt.title}</strong></td>
                                    <td><span className="badge badge-blue">{pt.patentNumber || '—'}</span></td>
                                    <td>{pt.researchProjectId}</td>
                                    <td>{pt.filingDate ? new Date(pt.filingDate).toLocaleDateString() : '—'}</td>
                                    <td>
                                        {user?.role === 'ADMIN' && (
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(pt.id)}>Delete</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && <CreatePatentModal onClose={() => setShowModal(false)} onCreated={pt => setPatents(p => [pt, ...p])} />}
        </div>
    );
}
