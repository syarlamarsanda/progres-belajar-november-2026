import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../auth'
import Field from '../components/Field'
import useTitle from '../utils/useTitle'

export default function Login() {
  useTitle('Login')

  const { saveUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    const res = await api('/auth/login', { method: 'POST', body: form })

    setLoading(false)

    if (res.ok) {
      saveUser(res.data.data)
      navigate('/')
      return
    }

    if (res.status === 401) {
      setErrors({ password: [res.data.message] })
    } else {
      setErrors(res.data.errors || {})
    }
  }

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <p className="muted">Welcome back to PintarMenabung.</p>
      <form onSubmit={submit}>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Password" error={errors.password}>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Loading...' : 'Login'}
        </button>
      </form>
      <p className="muted center">
        Don&apos;t have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  )
}
