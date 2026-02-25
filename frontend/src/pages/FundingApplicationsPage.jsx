import { useEffect, useState } from 'react';
import { getAllApplications, applyForFunding, updateApplicationStatus } from '../api/fundingApplicationsApi';
import { useAuth } from '../context/AuthContext';

const STATUS_BADGE = { PENDING: 'badge-yellow', APPROVED: 'badge-green', REJECTED: 'badge-red' };

function ApplyModal({ onClose, onCreated }) {
    const [form, setForm] = useState({ startupId: '', investorId: '', amount: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await applyForFunding({ ...form, amount: Number(form.amount), startupId: Number(form.startupId), investorId: Number(form.investorId) });
            onCreated(res.data); onClose();
        } catch (err) { setError(err.response?.data?.message || 'Failed to apply'); }
        finally { setLoading(false); }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header"><h3>💰 Apply for Funding</h3><button className="modal-close" onClick={onClose}>✕</button></div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && <div className="auth-error">⚠️ {error}</div>}
                        <div className="form-grid">
                            <div className="form-group"><label className="form-label">Startup ID</label><input type="number" className="form-input" required value={form.startupId} onChange={e => setForm(p => ({ ...p, startupId: e.target.value }))} /></div>
                            <div className="form-group"><label className="form-label">Investor ID</label><input type="number" className="form-input" required value={form.investorId} onChange={e => setForm(p => ({ ...p, investorId: e.target.value }))} /></div>
                            <div className="form-group form-grid-1"><label className="form-label">Amount ($)</label><input type="number" className="form-input" required value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} /></div>
                            <div className="form-group form-grid-1"><label className="form-label">Description</label><textarea className="form-textarea" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Submitting…' : 'Submit Application'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function FundingApplicationsPage() {
    const { user } = useAuth();
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        getAllApplications().then(r => setApps(r.data)).finally(() => setLoading(false));
    }, []);

    const handleStatus = async (id, status) => {
        try {
            const res = await updateApplicationStatus(id, status);
            setApps(prev => prev.map(a => a.id === id ? res.data : a));
        } catch (err) { alert('Failed: ' + err.message); }
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div><h1>Funding Applications</h1><p>Submit and manage funding requests</p></div>
                    {(user?.role === 'FOUNDER' || user?.role === 'ADMIN') && (
                        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Apply for Funding</button>
                    )}
                </div>
            </div>

            {apps.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">💰</span><p>No funding applications yet.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Startup</th><th>Investor</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            {apps.map(a => (
                                <tr key={a.id}>
                                    <td>#{a.id}</td>
                                    <td>{a.startupName || a.startupId}</td>
                                    <td>{a.investorEmail || a.investorId}</td>
                                    <td><strong>${a.amount?.toLocaleString()}</strong></td>
                                    <td><span className={`badge ${STATUS_BADGE[a.status] || 'badge-gray'}`}>{a.status || 'PENDING'}</span></td>
                                    <td>
                                        {(user?.role === 'INVESTOR' || user?.role === 'ADMIN') && a.status === 'PENDING' && (
                                            <div style={{ display: 'flex', gap: 8 }}>
                                                <button className="btn btn-success btn-sm" onClick={() => handleStatus(a.id, 'APPROVED')}>✅ Approve</button>
                                                <button className="btn btn-danger btn-sm" onClick={() => handleStatus(a.id, 'REJECTED')}>❌ Reject</button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && <ApplyModal onClose={() => setShowModal(false)} onCreated={a => setApps(p => [a, ...p])} />}
        </div>
    );
}
