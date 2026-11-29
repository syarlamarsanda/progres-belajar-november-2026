import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';

const INPUT_CLASS =
    'w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors';

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        document.title = 'Register';
    }, []);

    function handleChange(event) {
        setForm({ ...form, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);
        setError('');
        setFieldErrors({});

        const result = await apiRequest('/register', { method: 'POST', body: form });

        setLoading(false);

        if (!result.ok) {
            setError(result.data?.message || 'Registration failed');
            setFieldErrors(result.data?.errors || {});
            return;
        }
        navigate('/login');
    }
    function fieldError(name) {
        if (!fieldErrors[name]) {
            return null;
        }
        return (
            <p id={name + '-error'} className="mt-1 text-xs text-alert">
                {fieldErrors[name][0]}
            </p>
        );
    }

    return (
        <div className="mx-auto max-w-md">
            <div className="text-center mb-8">
                <h1 className="font-display text-4xl text-pitch">Register</h1>
            </div>

            {error && (
                <div
                    className="mb-6 rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert"
                    role="alert"
                    data-testid="register-error"
                >
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-chalkline rounded-card shadow-ticket p-6 sm:p-8 space-y-5"
            >
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">
                        Name
                    </label>
                    <input
                        id="name"
                        autoComplete="name"
                        placeholder="John Doe"
                        className={INPUT_CLASS}
                        aria-describedby="name-error"
                        data-testid="name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />
                    {fieldError('name')}
                </div>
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
                        value={form.email}
                        onChange={handleChange}
                    />
                    {fieldError('email')}
                </div>
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="password" className="block text-sm font-semibold text-ink">
                            Password
                        </label>
                    </div>
                    <input
                        id="password"
                        autoComplete="new-password"
                        placeholder="Enter your password"
                        className={INPUT_CLASS}
                        aria-describedby="password-error"
                        data-testid="password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                    />
                    {fieldError('password')}
                </div>
                <button
                    type="submit"
                    id="register-submit"
                    data-testid="register-submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light active:bg-pitch transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-ink/60">
                Already have an account?{' '}
                <Link
                    data-testid="nav-to-login"
                    className="font-semibold text-pitch hover:text-pitch-light transition-colors"
                    to="/login"
                >
                    Login
                </Link>
            </p>
        </div>
    );
}
