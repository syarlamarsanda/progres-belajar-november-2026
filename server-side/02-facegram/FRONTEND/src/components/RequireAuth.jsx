import { Navigate, Outlet } from 'react-router-dom'
import { getToken } from '../auth'
import Navbar from './Navbar'

function RequireAuth() {
  if (!getToken()) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default RequireAuth