import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import NotificationBell from './NotificationBell'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  let links = []
  if (!user) {
    links = [
      { to: '/', label: 'Home', end: true },
      { to: '/about', label: 'About' },
    ]
  } else if (user.role === 'student') {
    links = [
      { to: '/student/dashboard', label: 'Dashboard' },
      { to: '/submit', label: 'Submit' },
      { to: '/complaints', label: 'My Complaints' },
      { to: '/about', label: 'About' },
    ]
  } else {
    links = [
      { to: '/admin/dashboard', label: 'Dashboard' },
      { to: '/complaints', label: 'All Complaints' },
      { to: '/about', label: 'About' },
    ]
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="navbar-inner">

        {/* Brand */}
        <NavLink to="/" className="navbar-brand">
          <div className="brand-icon">C</div>
          <span>CampusCare</span>
        </NavLink>

        {/* Desktop links */}
        <ul className="navbar-links navbar-links-desktop">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="navbar-actions">
          {user && <NotificationBell />}

          {user ? (
            <div className="navbar-user-group">
              <div className="navbar-user-pill">
                <div className={`navbar-user-dot${user.role === 'admin' ? ' dot-admin' : ' dot-student'}`} />
                <span>{user.name.split(' ')[0]}</span>
              </div>
              <button className="navbar-logout" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <div className="navbar-auth-btns">
              <NavLink to="/login" className="btn-nav-login">Login</NavLink>
              <NavLink to="/register" className="btn-nav-register">Register</NavLink>
            </div>
          )}

          {/* Hamburger */}
          <button
            className="navbar-toggle"
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Toggle navigation"
          >
            <span className={`hamburger${menuOpen ? ' open' : ''}`}>
              <span /><span /><span />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`navbar-mobile${menuOpen ? ' open' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `navbar-mobile-link${isActive ? ' active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
        {user ? (
          <button className="navbar-mobile-logout" onClick={handleLogout}>Logout</button>
        ) : (
          <div className="navbar-mobile-auth">
            <NavLink to="/login" className="navbar-mobile-link">Login</NavLink>
            <NavLink to="/register" className="navbar-mobile-link">Register</NavLink>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
