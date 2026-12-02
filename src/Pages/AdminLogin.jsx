
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminLogin.css'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8090/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password')
      }

      if (data.role !== 'ADMIN') {
        throw new Error('Access denied! Admin account required.')
      }

      localStorage.setItem('adminToken', data.token)
      localStorage.setItem(
        'adminUser',
        JSON.stringify({
          id: data.id,
          fullName: data.fullName,
          email: data.email,
          role: data.role
        })
      )

      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-overlay"></div>

      <div className="admin-login-card">
        <div className="admin-login-brand">
          <div className="admin-brand-icon">E</div>
          <h1>Estate<span>Hub</span></h1>
          <p>ADMINISTRATION PORTAL</p>
        </div>

        <div className="admin-login-heading">
          <span className="admin-welcome-label">WELCOME BACK</span>
          <h2>Admin Login</h2>
          <p>Sign in to manage your properties and dashboard.</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-password">Password</label>

            <div className="admin-password-wrapper">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="admin-login-footer">
          <span className="admin-security-dot"></span>
          Secure Admin Access
        </div>
      </div>

      <div className="admin-login-bottom">
        © {new Date().getFullYear()} EstateHub. All rights reserved.
      </div>
    </div>
  )
}

export default AdminLogin
