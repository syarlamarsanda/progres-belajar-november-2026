export function getToken() {
  return localStorage.getItem('facegram_token')
}

export function getUser() {
  const user = localStorage.getItem('facegram_user')
  return user ? JSON.parse(user) : null
}

export function saveAuth(token, user) {
  localStorage.setItem('facegram_token', token)
  localStorage.setItem('facegram_user', JSON.stringify(user))
}

export function clearAuth() {
  localStorage.removeItem('facegram_token')
  localStorage.removeItem('facegram_user')
}