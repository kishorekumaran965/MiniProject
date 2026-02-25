import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLES = ['FOUNDER', 'MENTOR', 'INVESTOR'];

export default function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'FOUNDER' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(form);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data || 'Registration failed. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-box">
                <div className="auth-header">
                    <div className="auth-logo">V</div>
                    <h1>Create account</h1>
                    <p>Join the VentureHub ecosystem</p>
                </div>
                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="auth-error">⚠️ {error}</div>}
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            id="reg-name" type="text" className="form-input" placeholder="Jane Doe"
                            value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email address</label>
                        <input
                            id="reg-email" type="email" className="form-input" placeholder="you@example.com"
                            value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            id="reg-password" type="password" className="form-input" placeholder="Min. 6 characters"
                            value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">I am a…</label>
                        <select
                            id="reg-role" className="form-select"
                            value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                        >
                            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <button id="reg-submit" type="submit" className="auth-submit" disabled={loading}>
                        {loading ? '⏳ Creating account…' : 'Create Account →'}
                    </button>
                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
