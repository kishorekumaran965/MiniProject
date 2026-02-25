import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStartupById, assignMentor, getStartupFundings } from '../api/startupsApi';
import { getAllMentors } from '../api/mentorsApi';
import { useAuth } from '../context/AuthContext';

export default function StartupDetailPage() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [startup, setStartup] = useState(null);
    const [fundings, setFundings] = useState([]);
    const [mentors, setMentors] = useState([]);
    const [selectedMentorId, setSelectedMentorId] = useState('');
    const [loading, setLoading] = useState(true);
    const [assigning, setAssigning] = useState(false);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        Promise.all([
            getStartupById(id),
            getStartupFundings(id),
            getAllMentors(),
        ]).then(([s, f, m]) => {
            setStartup(s.data);
            setFundings(f.data);
            setMentors(m.data);
        }).finally(() => setLoading(false));
    }, [id]);

    const handleAssign = async () => {
        if (!selectedMentorId) return;
        setAssigning(true);
        try {
            const res = await assignMentor(id, selectedMentorId);
            setStartup(res.data);
            setMsg('✅ Mentor assigned successfully!');
        } catch {
            setMsg('❌ Failed to assign mentor.');
        } finally { setAssigning(false); }
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
    if (!startup) return <div className="empty-state"><p>Startup not found.</p></div>;

    return (
        <div>
            <div className="page-header">
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/startups')}>← Back</button>
                <h1 style={{ marginTop: 12 }}>{startup.name}</h1>
                {startup.industry && <span className="badge badge-purple" style={{ marginTop: 6 }}>{startup.industry}</span>}
                <p style={{ marginTop: 8, color: 'var(--text-secondary)' }}>{startup.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div className="card">
                    <div className="card-title">📋 Details</div>
                    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div><span style={{ color: 'var(--text-muted)', fontSize: 12 }}>FOUNDER ID</span><br /><strong>{startup.founderId || '—'}</strong></div>
                        <div><span style={{ color: 'var(--text-muted)', fontSize: 12 }}>MENTOR</span><br /><strong style={{ color: 'var(--success)' }}>{startup.mentorName || 'Not assigned'}</strong></div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">🎓 Assign Mentor</div>
                    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <select className="form-select" value={selectedMentorId} onChange={e => setSelectedMentorId(e.target.value)}>
                            <option value="">Select a mentor…</option>
                            {mentors.map(m => <option key={m.id} value={m.id}>{m.name || m.expertise || `Mentor #${m.id}`}</option>)}
                        </select>
                        <button className="btn btn-primary" onClick={handleAssign} disabled={assigning || !selectedMentorId}>
                            {assigning ? 'Assigning…' : 'Assign Mentor'}
                        </button>
                        {msg && <p style={{ fontSize: 13 }}>{msg}</p>}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: 28 }}>
                <div className="section-header"><h2>💰 Fundings</h2></div>
                {fundings.length === 0 ? (
                    <div className="empty-state"><span className="empty-icon">💰</span><p>No fundings yet.</p></div>
                ) : (
                    <div className="table-wrap">
                        <table>
                            <thead><tr><th>Type</th><th>Amount</th><th>Date</th></tr></thead>
                            <tbody>
                                {fundings.map(f => (
                                    <tr key={f.id}>
                                        <td>{f.fundingType}</td>
                                        <td>${f.amount?.toLocaleString()}</td>
                                        <td>{f.date ? new Date(f.date).toLocaleDateString() : '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
