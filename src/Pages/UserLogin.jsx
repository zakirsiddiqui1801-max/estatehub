
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './UserLogin.css'

function UserLogin() {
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

      if (data.role !== 'USER') {
        throw new Error('This login is for user accounts only.')
      }

      localStorage.setItem('userToken', data.token)

      localStorage.setItem(
        'userUser',
        JSON.stringify({
          id: data.id,
          fullName: data.fullName,
          email: data.email,
          role: data.role
        })
      )

      navigate('/home', { replace: true })

    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="user-login-page">

      <div className="user-login-card">

        <Link to="/" className="user-login-brand">
          <div className="user-login-brand-icon">E</div>
          <h1>Estate<span>Hub</span></h1>
          <p>YOUR PROPERTY, YOUR FUTURE</p>
        </Link>

        <div className="user-login-heading">
          <span>WELCOME BACK</span>
          <h2>Sign In</h2>
          <p>Login to discover your perfect property.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="user-form-group">
            <label htmlFor="user-email">Email Address</label>

            <input
              id="user-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="user-form-group">
            <label htmlFor="user-password">Password</label>

            <div className="user-password-wrapper">
              <input
                id="user-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && (
            <p className="user-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="user-login-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
            {!loading && <span>→</span>}
          </button>

        </form>

        <div className="user-login-signup">
          Don't have an account?
          {' '}
          <Link to="/signup">Create Account</Link>
        </div>

        <div className="user-login-admin">
          Are you an administrator?
          {' '}
          <Link to="/admin/login">Admin Login</Link>
        </div>

        <Link to="/" className="user-login-back">
          ← Back to Welcome Page
        </Link>

      </div>

    </div>
  )
}

export default UserLogin
