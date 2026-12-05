import { useEffect, useState } from 'react'

const CONFIG = {
  total:      { icon: '📋', label: 'total',      gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
  pending:    { icon: '⏳', label: 'pending',    gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  inprogress: { icon: '🔧', label: 'inprogress', gradient: 'linear-gradient(135deg,#2563eb,#06b6d4)' },
  resolved:   { icon: '✅', label: 'resolved',   gradient: 'linear-gradient(135deg,#16a34a,#059669)' },
}

function StatCard({ label, value, type }) {
  const cfg = CONFIG[type] || CONFIG.total
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const num = Number(value)
    if (!num || isNaN(num)) { setDisplay(value); return }
    let start = 0
    const step = Math.ceil(num / 25)
    const timer = setInterval(() => {
      start += step
      if (start >= num) { setDisplay(num); clearInterval(timer) }
      else setDisplay(start)
    }, 40)
    return () => clearInterval(timer)
  }, [value])

  return (
    <div className={`stat-card stat-card-v2 ${cfg.label}`}>
      <div className="stat-card-icon-wrap" style={{ background: cfg.gradient }}>
        <span className="stat-card-icon">{cfg.icon}</span>
      </div>
      <div className="stat-card-body">
        <div className="stat-number">{display}</div>
        <div className="stat-label">{label}</div>
      </div>
      <div className="stat-card-bar" style={{ background: cfg.gradient }} />
    </div>
  )
}

export default StatCard
