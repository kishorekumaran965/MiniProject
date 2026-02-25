import { useEffect, useState } from 'react';
import { getPendingMentors, approveMentor } from '../api/mentorsApi';

export default function MentorApprovalPage() {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(null);

    useEffect(() => {
        getPendingMentors().then(r => setMentors(r.data)).finally(() => setLoading(false));
    }, []);

    const handle = async (id, status) => {
        setProcessing(id);
        try {
            const res = await approveMentor(id, status);
            setMentors(prev => prev.map(m => m.id === id ? res.data : m));
        } catch (err) {
            alert('Action failed: ' + (err.response?.data?.message || err.message));
        } finally { setProcessing(null); }
    };

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <h1>⏳ Pending Mentor Approvals</h1>
                <p>Review and approve or reject mentor applications</p>
            </div>
            {mentors.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">✅</span><p>No pending mentor applications.</p></div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th><th>Name</th><th>Expertise</th><th>Experience</th><th>Status</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mentors.map(m => (
                                <tr key={m.id}>
                                    <td>#{m.id}</td>
                                    <td><strong>{m.name || '—'}</strong></td>
                                    <td>{m.expertise || '—'}</td>
                                    <td>{m.experience ? `${m.experience} yrs` : '—'}</td>
                                    <td>
                                        <span className={`badge ${m.approvalStatus === 'APPROVED' ? 'badge-green' : m.approvalStatus === 'REJECTED' ? 'badge-red' : 'badge-yellow'}`}>
                                            {m.approvalStatus || 'PENDING'}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <button
                                                className="btn btn-success btn-sm"
                                                disabled={processing === m.id || m.approvalStatus === 'APPROVED'}
                                                onClick={() => handle(m.id, 'APPROVED')}
                                            >
                                                ✅ Approve
                                            </button>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                disabled={processing === m.id || m.approvalStatus === 'REJECTED'}
                                                onClick={() => handle(m.id, 'REJECTED')}
                                            >
                                                ❌ Reject
                                            </button>
                                        </div>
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
