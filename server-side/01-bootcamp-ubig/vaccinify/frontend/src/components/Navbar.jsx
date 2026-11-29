import { Link, useNavigate, useLocation } from 'react-router-dom'
import { BASE_URL } from '../api'

function Navbar() {
  const navigate = useNavigate()
  useLocation()

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))

  async function handleLogout(e) {
    e.preventDefault()

    const response = await fetch(`${BASE_URL}/auth/logout?token=${token}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
      },
    })

    const data = await response.json()

    localStorage.removeItem('token')
    localStorage.removeItem('user')

    alert(data.message)
    navigate('/', { replace: true })
  }

  return (
    <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
      <div className="container">
        <Link className="navbar-brand" to={token ? '/dashboard' : '/'}>Vaccination Platform</Link>
        <button className="navbar-toggler" type="button">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ml-auto">
            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">{user.name}</Link>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#" onClick={handleLogout}>Logout</a>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link className="nav-link" to="/">Login</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar