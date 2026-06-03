const AuthLayout = ({ children }) => {
    return (
        <div className="auth-shell">
            <aside className="auth-hero" aria-hidden="true">
                <div className="brand">
                    <div className="brand-mark">A</div>
                    <span>Authentica</span>
                </div>

                <div className="hero-copy">
                    <h1>Secure access, beautifully simple.</h1>
                    <p>
                        Sign in to manage your workspace with enterprise-grade
                        authentication built for modern teams.
                    </p>
                    <ul className="hero-features">
                        <li><span className="check">✓</span> End-to-end encrypted sessions</li>
                        <li><span className="check">✓</span> Lightning-fast, modern UX</li>
                        <li><span className="check">✓</span> Built with security best practices</li>
                    </ul>
                </div>

                <div className="hero-footer">
                    © {new Date().getFullYear()} Authentica. All rights reserved.
                </div>
            </aside>

            <main className="auth-main">
                {children}
            </main>
        </div>
    );
};

export default AuthLayout;
