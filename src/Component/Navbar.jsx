
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  const websitePages = [
    '/home',
    '/properties',
    '/about',
    '/service',
    '/contact'
  ]

  const isWebsitePage = websitePages.includes(location.pathname)

  // Check active admin session
  const isAdmin = (() => {
    try {
      const token = localStorage.getItem('adminToken')
      const admin = JSON.parse(
        localStorage.getItem('adminUser') || 'null'
      )

      return Boolean(
        isWebsitePage &&
        token &&
        admin?.role === 'ADMIN'
      )
    } catch {
      return false
    }
  })()

  return (
    <header className="site-header">
      <nav className="navbar">

        <Link to="/home" className="logo" onClick={closeMenu}>
          <span>EstateHub.</span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>

          <li>
            <NavLink to="/home" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/properties" onClick={closeMenu}>
              Properties
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>
          </li>

          <li>
            <NavLink to="/service" onClick={closeMenu}>
              Service
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>

          {isAdmin && (
            <li>
              <Link
                to="/admin/dashboard"
                className="nav-admin-dashboard"
                onClick={closeMenu}
              >
                Admin Dashboard
              </Link>
            </li>
          )}

        </ul>

        <Link to="/contact" className="nav-contact" onClick={closeMenu}>
          Get in Touch <span>↗</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>
    </header>
  )
}

export default Navbar
