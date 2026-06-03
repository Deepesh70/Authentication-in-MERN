import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import AuthLayout from './AuthLayout';
import { LogoutIcon } from './icons';

const Welcome = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        let cancelled = false;
        const checkAuth = async () => {
            try {
                const response = await api.get('/auth/me');
                if (!cancelled) setUser(response.data.user);
            } catch {
                if (!cancelled) navigate('/login');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        checkAuth();
        return () => { cancelled = true; };
    }, [navigate]);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await api.post('/auth/logout');
            navigate('/login');
        } catch (err) {
            console.error('Logout failed', err);
            setLoggingOut(false);
        }
    };

    if (loading) {
        return (
            <AuthLayout>
                <div className="auth-card" style={{ textAlign: 'center' }}>
                    <div className="spinner" style={{ margin: '0 auto 1rem' }} />
                    <h2 className="auth-card__title" style={{ fontSize: '1.25rem' }}>Verifying your session…</h2>
                </div>
            </AuthLayout>
        );
    }

    const initial = user?.email?.[0]?.toUpperCase() || '?';

    return (
        <AuthLayout>
            <div className="auth-card" role="region" aria-labelledby="welcome-title">
                <div className="avatar" aria-hidden="true">{initial}</div>
                <h2 id="welcome-title" className="auth-card__title" style={{ textAlign: 'center' }}>
                    You&apos;re signed in
                </h2>
                <p className="auth-card__subtitle" style={{ textAlign: 'center' }}>
                    Welcome back to your dashboard.
                </p>

                <div className="welcome-info">
                    <p className="label">Signed in as</p>
                    <div className="user-email">{user?.email}</div>
                </div>

                <button
                    onClick={handleLogout}
                    className="btn btn-ghost"
                    disabled={loggingOut}
                >
                    {loggingOut ? <span className="spinner" aria-hidden="true" /> : <LogoutIcon />}
                    {loggingOut ? 'Signing out…' : 'Secure logout'}
                </button>
            </div>
        </AuthLayout>
    );
};

export default Welcome;
