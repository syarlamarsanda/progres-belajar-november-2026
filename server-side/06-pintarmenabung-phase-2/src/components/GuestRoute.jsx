import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth'

export default function GuestRoute({ children }) {
  const { token } = useAuth()

  if (token) {
    return <Navigate to="/" replace />
  }

  return children
}
