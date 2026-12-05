import { Link } from 'react-router-dom'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-icon">C</div>
          <div>
            <div className="footer-brand-name">CampusCare</div>
            <div className="footer-brand-tag">Smart Campus Complaint System</div>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="footer-copy">
          © {year} CampusCare. Built with React, Node.js &amp; MongoDB.
        </div>
      </div>
    </footer>
  )
}

export default Footer
