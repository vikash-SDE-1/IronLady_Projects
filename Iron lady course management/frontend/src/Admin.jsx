import { useState } from 'react'
import './Admin.css'

export default function Admin({ onLoginSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.')
      return
    }

    // Simple demo validation (replace with real API call later)
    if (username === 'vikash' && password === '1234') {
      setIsLoggedIn(true)
      onLoginSuccess?.()
    } else {
      setError('Invalid username or password.')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setError('')
  }

  if (isLoggedIn) {
    return (
      <div className="admin-login-page">
        <div className="admin-card admin-welcome">
          <h2>Welcome, Admin</h2>
          <p>You are logged in successfully.</p>
          <button type="button" className="admin-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-login-page">
      <div className="admin-card">
        <h1>Admin Login</h1>
        <form onSubmit={handleSubmit}>
          {error && <div className="admin-error">{error}</div>}
          <div className="admin-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>
          <div className="admin-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="admin-btn">
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}
