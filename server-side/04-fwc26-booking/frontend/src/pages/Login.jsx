import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../auth.jsx';

const INPUT_CLASS =
    'w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors';

export default function Login() {
    const { saveLogin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        document.title = 'Login';
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);
        setError('');
        setFieldErrors({});

        const result = await apiRequest('/login', {
            method: 'POST',
            body: { email, password },
        });

        setLoading(false);

        if (!result.ok) {
            setError(result.data?.message || 'Login failed');
            setFieldErrors(result.data?.errors || {});
            return;
        }

        saveLogin(result.data.data.user);
        navigate(location.state?.from || '/');
    }

    return (
        <div className="mx-auto max-w-md">
            <div className="text-center mb-8">
                <h1 className="font-display text-4xl text-pitch">Log in to FWC26</h1>
            </div>

            {error && (
                <div
                    className="mb-6 rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert"
                    role="alert"
                    data-testid="login-error"
                >
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-chalkline rounded-card shadow-ticket p-6 sm:p-8 space-y-5"
            >
                <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
                        Email address
                    </label>
                    <input
                        id="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                        aria-describedby="email-error"
                        data-testid="email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                    {fieldErrors.email && (
                        <p id="email-error" className="mt-1 text-xs text-alert">
                            {fieldErrors.email[0]}
                        </p>
                    )}
                </div>
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="password" className="block text-sm font-semibold text-ink">
                            Password
                        </label>
                    </div>
                    <input
                        id="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        className={INPUT_CLASS}
                        aria-describedby="password-error"
                        data-testid="password"
                        type="password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                    {fieldErrors.password && (
                        <p id="password-error" className="mt-1 text-xs text-alert">
                            {fieldErrors.password[0]}
                        </p>
                    )}
                </div>
                <button
                    type="submit"
                    id="login-submit"
                    data-testid="login-submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light active:bg-pitch transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {loading ? 'Logging in...' : 'Log in'}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-ink/60">
                New to FWC26?{' '}
                <Link
                    data-testid="nav-to-register"
                    className="font-semibold text-pitch hover:text-pitch-light transition-colors"
                    to="/register"
                >
                    Create an account
                </Link>
            </p>
        </div>
    );
}
