import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../lib/supabase'
import './Auth.css'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await auth.signIn(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleWhatsApp() {
    const message = 'Hi! I need an account to create wedding invitations. Can you help me create one?'
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">💒</div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to manage your wedding invitations</p>
          </div>

          <div className="auth-notice">
            <p>Your account must be created by an administrator.</p>
            <p>Need an account? <button className="link-button" onClick={handleWhatsApp}>Contact us</button> to get started.</p>
            <p className="admin-notice">Are you an administrator? <Link to="/superadmin">Access Admin Panel</Link></p>
          </div>

          {error && <div className="error-message visible">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Having trouble signing in? <button className="link-button" onClick={handleWhatsApp}>Contact support</button></p>
          </div>
        </div>
      </div>
    </div>
  )
}
