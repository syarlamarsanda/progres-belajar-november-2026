import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'

export default function Navbar() {
  const { user, request, clearUser } = useAuth()
  const navigate = useNavigate()

  async function logout() {
    await request('/auth/logout', { method: 'POST' })
    clearUser()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">PintarMenabung</Link>
        {user ? (
          <div className="nav-right">
            <span className="nav-user">{user.name}</span>
            <button type="button" className="btn btn-outline" onClick={logout}>Logout</button>
          </div>
        ) : (
          <div className="nav-right">
            <NavLink to="/login" className="nav-link">Login</NavLink>
            <NavLink to="/register" className="nav-link">Register</NavLink>
          </div>
        )}
      </div>
    </nav>
  )
}
