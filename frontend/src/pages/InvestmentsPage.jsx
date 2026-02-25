import { useEffect, useState } from 'react';
import { getAllInvestments, createInvestment, deleteInvestment } from '../api/investmentsApi';
import { useAuth } from '../context/AuthContext';

function CreateInvestmentModal({ onClose, onCreated }) {
    const [form, setForm] = useState({ investorId: '', startupId: '', amount: '', investmentDate: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await createInvestment({ ...form, amount: Number(form.amount), investorId: Number(form.investorId), startupId: Number(form.startupId) });
            onCreated(res.data); onClose();
        } catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setLoading(false); }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <h3>📈 New Investment</h3>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && <div className="auth-error">⚠️ {error}</div>}
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="form-label">Investor User ID</label>
                                <input type="number" className="form-input" required value={form.investorId} onChange={e => setForm(p => ({ ...p, investorId: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Startup ID</label>
                                <input type="number" className="form-input" required value={form.startupId} onChange={e => setForm(p => ({ ...p, startupId: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Amount ($)</label>
                                <input type="number" className="form-input" required value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Investment Date</label>
                                <input type="date" className="form-input" value={form.investmentDate} onChange={e => setForm(p => ({ ...p, investmentDate: e.target.value }))} />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving…' : 'Create'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function InvestmentsPage() {
    const { user } = useAuth();
    const [investments, setInvestments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        getAllInvestments().then(r => setInvestments(r.data)).finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Delete this investment?')) return;
        await deleteInvestment(id);
        setInvestments(p => p.filter(i => i.id !== id));
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div><h1>Investments</h1><p>Track all investment activities</p></div>
                    {(user?.role === 'INVESTOR' || user?.role === 'ADMIN') && (
                        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Investment</button>
                    )}
                </div>
            </div>

            {investments.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">📈</span><p>No investments yet.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Investor</th><th>Startup</th><th>Amount</th><th>Date</th><th></th></tr></thead>
                        <tbody>
                            {investments.map(inv => (
                                <tr key={inv.id}>
                                    <td>#{inv.id}</td>
                                    <td>{inv.investorEmail || inv.investorId}</td>
                                    <td>{inv.startupName || inv.startupId}</td>
                                    <td><strong style={{ color: 'var(--success)' }}>${inv.amount?.toLocaleString()}</strong></td>
                                    <td>{inv.investmentDate ? new Date(inv.investmentDate).toLocaleDateString() : '—'}</td>
                                    <td>
                                        {user?.role === 'ADMIN' && (
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(inv.id)}>Delete</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && <CreateInvestmentModal onClose={() => setShowModal(false)} onCreated={i => setInvestments(p => [i, ...p])} />}
        </div>
    );
}
