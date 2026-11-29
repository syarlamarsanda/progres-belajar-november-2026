import { createContext, useContext, useState } from 'react'
import { api } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'))
    } catch {
      return null
    }
  })

  function saveUser(data) {
    localStorage.setItem('user', JSON.stringify(data))
    setUser(data)
  }

  function clearUser() {
    localStorage.removeItem('user')
    setUser(null)
  }

  async function request(path, options = {}) {
    const res = await api(path, { ...options, token: user?.token })

    if (res.status === 401 && user) {
      clearUser()
    }

    return res
  }

  return (
    <AuthContext.Provider value={{ user, token: user?.token, saveUser, clearUser, request }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
