import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import api from '../api'
import { getUser, saveAuth } from '../auth'
import GuestNavbar from '../components/GuestNavbar'

function Login() {
  const navigate = useNavigate()
  const user = getUser()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Login - Facegram'
  }, [])

  if (user) {
    return <Navigate to={`/users/${user.username}`} replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/auth/login', {
        username: username,
        password: password,
      })

      saveAuth(response.data.token, response.data.user)
      navigate(`/users/${response.data.user.username}`)
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message)
      } else {
        setError('Cannot connect to server')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <GuestNavbar />

      <main className="mt-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                  <h5 className="mb-0">Login</h5>
                </div>
                <div className="card-body">
                  {error && (
                    <div className="alert alert-danger py-2">{error}</div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                      <label htmlFor="username">Username</label>
                      <input
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                      {loading ? 'Loading...' : 'Login'}
                    </button>
                  </form>
                </div>
              </div>

              <div className="text-center mt-4">
                Don't have account? <Link to="/register">Register</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Login