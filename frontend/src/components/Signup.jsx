import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import AuthLayout from './AuthLayout';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon, AlertIcon } from './icons';

const Signup = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) =>
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/auth/signup', formData);
            setToast('Account created. Redirecting to sign in…');
            setTimeout(() => navigate('/login'), 1100);
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div className="auth-card" role="region" aria-labelledby="signup-title">
                <h2 id="signup-title" className="auth-card__title">Create your account</h2>
                <p className="auth-card__subtitle">It only takes a minute to get started.</p>

                {error && (
                    <div className="alert alert-error" role="alert" aria-live="polite">
                        <AlertIcon /> <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <div className="input-wrap">
                            <span className="leading-icon"><MailIcon /></span>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="name@company.com"
                                required
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrap">
                            <span className="leading-icon"><LockIcon /></span>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                placeholder="At least 8 characters"
                                minLength={8}
                                required
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                className="trailing-btn"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading && <span className="spinner" aria-hidden="true" />}
                        {loading ? 'Creating account…' : 'Create account'}
                    </button>
                </form>

                <p className="muted-row">
                    Already have an account?
                    <button type="button" className="link-btn" onClick={() => navigate('/login')}>
                        Sign in instead
                    </button>
                </p>
            </div>

            {toast && (
                <div className="toast" role="status" aria-live="polite">
                    <span className="dot" /> {toast}
                </div>
            )}
        </AuthLayout>
    );
};

export default Signup;
