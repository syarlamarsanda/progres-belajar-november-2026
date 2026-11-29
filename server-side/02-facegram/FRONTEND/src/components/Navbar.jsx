import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { clearAuth, getUser } from '../auth'

function Navbar() {
  const navigate = useNavigate()
  const user = getUser()

  async function handleLogout(e) {
    e.preventDefault()

    try {
      await api.post('/auth/logout')
    } catch (err) {
      console.log(err.response?.data)
    } finally {
      clearAuth()
      navigate('/')
    }
  }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/home">Facegram</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to={`/users/${user?.username}`}>@{user?.username}</Link>
          <a className="nav-link" href="#" onClick={handleLogout}>Logout</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar