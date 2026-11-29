import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout(event) {
        event.preventDefault();
        await logout();
        navigate('/login');
    }

    return (
        <header className="border-b border-chalkline bg-floodlight/95 backdrop-blur sticky top-0 z-30">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link className="font-display text-2xl tracking-wide text-pitch" to="/">
                        FWC26
                    </Link>
                    <nav className="hidden sm:flex items-center gap-6 font-medium text-ink/70">
                        <NavLink end className={({ isActive }) => (isActive ? 'text-pitch active' : '')} to="/">
                            Fixtures
                        </NavLink>
                    </nav>
                </div>
                <div className="flex items-center gap-6">
                    {user ? (
                        <>
                            <Link className="hover:text-pitch transition-colors" to="/my-bookings">
                                My Bookings
                            </Link>
                            <span>{user.name}</span>
                            <a href="/login" onClick={handleLogout} className="hover:text-pitch transition-colors">
                                Logout
                            </a>
                        </>
                    ) : (
                        <>
                            <Link className="hover:text-pitch transition-colors" to="/login">
                                Login
                            </Link>
                            <Link className="hover:text-pitch transition-colors" to="/register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
