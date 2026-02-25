import { useEffect, useState } from 'react';
import { getAllMentors } from '../api/mentorsApi';

export default function MentorsPage() {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAllMentors().then(r => setMentors(r.data)).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    return (
        <div>
            <div className="page-header">
                <h1>Mentors</h1>
                <p>Browse all approved mentors on the platform</p>
            </div>
            {mentors.length === 0 ? (
                <div className="empty-state"><span className="empty-icon">🎓</span><p>No mentors found.</p></div>
            ) : (
                <div className="grid-2">
                    {mentors.map(m => (
                        <div key={m.id} className="card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 700, fontSize: 20, color: '#fff', flexShrink: 0
                                }}>
                                    {(m.name || m.expertise || 'M')[0]}
                                </div>
                                <div>
                                    <div className="card-title">{m.name || `Mentor #${m.id}`}</div>
                                    {m.expertise && <span className="badge badge-green" style={{ marginTop: 4 }}>{m.expertise}</span>}
                                </div>
                            </div>
                            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {m.bio && <p className="card-sub">{m.bio}</p>}
                                {m.experience && <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>📅 {m.experience} yrs experience</p>}
                                <div>
                                    <span className={`badge ${m.approvalStatus === 'APPROVED' ? 'badge-green' : m.approvalStatus === 'PENDING' ? 'badge-yellow' : 'badge-red'}`}>
                                        {m.approvalStatus || 'APPROVED'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
