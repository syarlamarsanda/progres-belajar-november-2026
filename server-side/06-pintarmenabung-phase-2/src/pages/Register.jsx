import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../auth'
import Field from '../components/Field'
import useTitle from '../utils/useTitle'

export default function Register() {
  useTitle('Register')

  const { saveUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ full_name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    const res = await api('/auth/register', { method: 'POST', body: form })

    setLoading(false)

    if (res.ok) {
      saveUser(res.data.data)
      navigate('/')
      return
    }

    setErrors(res.data.errors || {})
  }

  return (
    <div className="auth-card">
      <h1>Register</h1>
      <p className="muted">Start managing your money today.</p>
      <form onSubmit={submit}>
        <Field label="Full Name" error={errors.name || errors.full_name}>
          <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Password" error={errors.password}>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Loading...' : 'Register'}
        </button>
      </form>
      <p className="muted center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}
