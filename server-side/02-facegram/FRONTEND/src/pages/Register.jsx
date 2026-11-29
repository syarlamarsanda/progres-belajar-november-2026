import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import api from '../api'
import { getUser, saveAuth } from '../auth'
import GuestNavbar from '../components/GuestNavbar'
import FieldError from '../components/FieldError'

function Register() {
  const navigate = useNavigate()
  const user = getUser()

  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [bio, setBio] = useState('')
  const [isPrivate, setIsPrivate] = useState(false)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Register - Facegram'
  }, [])

  if (user) {
    return <Navigate to={`/users/${user.username}`} replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setErrors({})
    setLoading(true)

    try {
      const response = await api.post('/auth/register', {
        full_name: fullName,
        username: username,
        password: password,
        bio: bio,
        is_private: isPrivate,
      })

      saveAuth(response.data.token, response.data.user)
      navigate(`/users/${response.data.user.username}`)
    } catch (err) {
      if (err.response) {
        setMessage(err.response.data.message)
        setErrors(err.response.data.errors ?? {})
      } else {
        setMessage('Cannot connect to server')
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
                  <h5 className="mb-0">Register</h5>
                </div>
                <div className="card-body">
                  {message && (
                    <div className="alert alert-danger py-2">{message}</div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                      <label htmlFor="full_name">Full Name</label>
                      <input
                        type="text"
                        className={`form-control ${errors.full_name ? 'is-invalid' : ''}`}
                        id="full_name"
                        name="full_name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                      <FieldError messages={errors.full_name} />
                    </div>

                    <div className="mb-2">
                      <label htmlFor="username">Username</label>
                      <input
                        type="text"
                        className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                        id="username"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                      <FieldError messages={errors.username} />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        id="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <FieldError messages={errors.password} />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="bio">Bio</label>
                      <textarea
                        name="bio"
                        id="bio"
                        cols="30"
                        rows="3"
                        className={`form-control ${errors.bio ? 'is-invalid' : ''}`}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                      ></textarea>
                      <FieldError messages={errors.bio} />
                    </div>

                    <div className="mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="checkbox"
                          id="is_private"
                          name="is_private"
                          checked={isPrivate}
                          onChange={(e) => setIsPrivate(e.target.checked)}
                        />
                        <label htmlFor="is_private">Private Account</label>
                      </div>
                      <FieldError messages={errors.is_private} />
                    </div>

                    <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                      {loading ? 'Loading...' : 'Register'}
                    </button>
                  </form>
                </div>
              </div>

              <div className="text-center mt-4">
                Already have an account? <Link to="/">Login</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Register