import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchPublicStats } from '../api'
import { useAuth } from '../context/useAuth'

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (value === 0) return
    let start = 0
    const step = Math.ceil(value / 30)
    const timer = setInterval(() => {
      start += step
      if (start >= value) { setDisplay(value); clearInterval(timer) }
      else setDisplay(start)
    }, 30)
    return () => clearInterval(timer)
  }, [value])
  return <span>{display}</span>
}

function Home() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 })

  useEffect(() => {
    fetchPublicStats().then(setStats).catch(() => {})
  }, [])

  let heroButtons
  if (!user) {
    heroButtons = (
      <div className="hero-buttons">
        <Link to="/register" className="btn btn-hero-primary">🚀 Get Started Free</Link>
        <Link to="/login" className="btn btn-hero-outline">Sign In</Link>
      </div>
    )
  } else if (user.role === 'student') {
    heroButtons = (
      <div className="hero-buttons">
        <Link to="/submit" className="btn btn-hero-primary">📝 Report a Complaint</Link>
        <Link to="/student/dashboard" className="btn btn-hero-outline">My Dashboard</Link>
      </div>
    )
  } else {
    heroButtons = (
      <div className="hero-buttons">
        <Link to="/admin/dashboard" className="btn btn-hero-primary">🛡️ Admin Dashboard</Link>
        <Link to="/complaints" className="btn btn-hero-outline">All Complaints</Link>
      </div>
    )
  }

  const features = [
    { icon: '📝', title: 'Easy Submission', desc: 'Report any campus issue in under a minute with our simple form.', color: '#2563eb' },
    { icon: '🔍', title: 'Real-time Tracking', desc: 'Track your complaint status live — Pending, In Progress, or Resolved.', color: '#7c3aed' },
    { icon: '🔔', title: 'Instant Notifications', desc: 'Get notified the moment your complaint status changes.', color: '#d97706' },
    { icon: '🛡️', title: 'Role-based Access', desc: 'Students and admins each get their own secure, tailored experience.', color: '#16a34a' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Admins get a full system-wide view to manage and prioritize issues.', color: '#dc2626' },
    { icon: '🏫', title: 'Better Campus Life', desc: 'Faster resolution means a better environment for everyone.', color: '#0891b2' },
  ]

  const steps = [
    { num: '01', title: 'Register', desc: 'Create your student account with your college email.' },
    { num: '02', title: 'Submit', desc: 'Fill out the complaint form — takes less than a minute.' },
    { num: '03', title: 'Track', desc: 'Watch your complaint move from Pending to Resolved.' },
  ]

  return (
    <div className="home-page">

      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-bg-blobs">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">🎓 Smart Campus Management System</div>
          <h1 className="hero-title">
            Your Campus Issues,<br />
            <span className="hero-title-accent">Resolved Fast.</span>
          </h1>
          <p className="hero-desc">
            CampusCare connects students and administrators to fix campus problems quickly.
            Submit complaints, track progress, and get real-time updates — all in one place.
          </p>
          {heroButtons}
          <div className="hero-trust">
            <span>✅ Free to use</span>
            <span>✅ Secure & private</span>
            <span>✅ Real-time updates</span>
          </div>
        </div>
      </section>

      {/* ── Live Stats ── */}
      <section className="home-stats-section">
        <div className="page-container">
          <div className="home-stats-grid">
            <div className="home-stat-item">
              <div className="home-stat-num blue"><AnimatedNumber value={stats.total} /></div>
              <div className="home-stat-label">Total Complaints</div>
            </div>
            <div className="home-stat-divider" />
            <div className="home-stat-item">
              <div className="home-stat-num yellow"><AnimatedNumber value={stats.pending} /></div>
              <div className="home-stat-label">Pending</div>
            </div>
            <div className="home-stat-divider" />
            <div className="home-stat-item">
              <div className="home-stat-num blue"><AnimatedNumber value={stats.inProgress} /></div>
              <div className="home-stat-label">In Progress</div>
            </div>
            <div className="home-stat-divider" />
            <div className="home-stat-item">
              <div className="home-stat-num green"><AnimatedNumber value={stats.resolved} /></div>
              <div className="home-stat-label">Resolved</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="home-features-section">
        <div className="page-container">
          <div className="home-section-head">
            <p className="home-section-tag">Features</p>
            <h2 className="home-section-title">Everything you need</h2>
            <p className="home-section-sub">
              Built for students and administrators to make campus life smoother.
            </p>
          </div>
          <div className="home-features-grid">
            {features.map((f, i) => (
              <div className="home-feature-card" key={i}>
                <div className="home-feature-icon" style={{ background: f.color + '18', color: f.color }}>
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="home-steps-section">
        <div className="page-container">
          <div className="home-section-head">
            <p className="home-section-tag">How It Works</p>
            <h2 className="home-section-title">3 simple steps</h2>
          </div>
          <div className="home-steps-grid">
            {steps.map((s, i) => (
              <div className="home-step-card" key={i}>
                <div className="home-step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < steps.length - 1 && <div className="home-step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      {!user && (
        <section className="home-cta-section">
          <div className="page-container">
            <div className="home-cta-card">
              <h2>Ready to get your complaints resolved?</h2>
              <p>Join CampusCare today and experience a smarter campus.</p>
              <div className="hero-buttons">
                <Link to="/register" className="btn btn-hero-primary">Create Free Account</Link>
                <Link to="/login" className="btn btn-cta-outline">Sign In</Link>
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  )
}

export default Home
