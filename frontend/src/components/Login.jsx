import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import AuthLayout from './AuthLayout';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon, AlertIcon } from './icons';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) =>
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/auth/login', formData);
            navigate('/welcome');
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div className="auth-card" role="region" aria-labelledby="login-title">
                <h2 id="login-title" className="auth-card__title">Welcome back</h2>
                <p className="auth-card__subtitle">Sign in to continue to your dashboard.</p>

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
                                autoComplete="current-password"
                                placeholder="••••••••"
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
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <p className="muted-row">
                    Don&apos;t have an account?
                    <button type="button" className="link-btn" onClick={() => navigate('/signup')}>
                        Create one for free
                    </button>
                </p>
            </div>
        </AuthLayout>
    );
};

export default Login;
