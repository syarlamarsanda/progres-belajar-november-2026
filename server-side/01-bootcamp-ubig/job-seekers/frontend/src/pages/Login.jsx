import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { BASE_URL } from '../api'

function Login() {
  const [idCardNumber, setIdCardNumber] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id_card_number: idCardNumber,
        password: password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      setError(data.message)
      return
    }

    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data))
    navigate('/dashboard')
  }
  if (localStorage.getItem('token')) {
        return <Navigate to="/dashboard" replace />
      }
  return (
    <main>
      <header className="jumbotron">
        <div className="container text-center">
          <h1 className="display-4">Job Seekers Platform</h1>
        </div>
      </header>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form className="card card-default" onSubmit={handleSubmit}>
              <div className="card-header">
                <h4 className="mb-0">Login</h4>
              </div>
              <div className="card-body">
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="form-group row align-items-center">
                  <div className="col-4 text-right">ID Card Number</div>
                  <div className="col-8">
                    <input
                      type="text"
                      className="form-control"
                      value={idCardNumber}
                      onChange={(e) => setIdCardNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group row align-items-center">
                  <div className="col-4 text-right">Password</div>
                  <div className="col-8">
                    <input
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group row align-items-center mt-4">
                  <div className="col-4"></div>
                  <div className="col-8">
                    <button type="submit" className="btn btn-primary">Login</button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login