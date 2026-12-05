import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitComplaint } from '../api'
import { useAuth } from '../context/useAuth'

const CATEGORIES = [
  { value: 'Hostel',     icon: '🏠' },
  { value: 'Classroom',  icon: '📚' },
  { value: 'Electrical', icon: '⚡' },
  { value: 'Water',      icon: '💧' },
  { value: 'Cleaning',   icon: '🧹' },
  { value: 'Internet',   icon: '🌐' },
  { value: 'Other',      icon: '📌' },
]

const EMPTY_FORM = { title: '', category: '', location: '', description: '' }

function validate(form) {
  const errors = {}
  if (!form.title.trim()) errors.title = 'Complaint title is required.'
  if (!form.category) errors.category = 'Please select a category.'
  if (!form.location.trim()) errors.location = 'Campus location is required.'
  if (!form.description.trim()) errors.description = 'Please describe the complaint.'
  else if (form.description.trim().length < 10) errors.description = 'Description is too short (min 10 characters).'
  return errors
}

function SubmitComplaint() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [successId, setSuccessId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleCategorySelect = (val) => {
    setForm(prev => ({ ...prev, category: val }))
    if (errors.category) setErrors(prev => ({ ...prev, category: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return }
    setLoading(true)
    setServerError('')
    try {
      const saved = await submitComplaint(form)
      setSuccessId(saved.id)
      setForm(EMPTY_FORM)
      setErrors({})
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <div className="submit-page">

        {/* Page header */}
        <div className="submit-header">
          <div className="submit-header-icon">📝</div>
          <div>
            <h1>Submit a Complaint</h1>
            <p className="page-subtitle">Report a campus issue and track it to resolution.</p>
          </div>
        </div>

        {/* User banner */}
        <div className="user-info-banner">
          <div className="user-info-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <span className="user-info-name">{user?.name}</span>
            {user?.studentId && <span className="user-info-id"> · ID: {user.studentId}</span>}
            <div className="user-info-email">{user?.email}</div>
          </div>
        </div>

        {/* Success */}
        {successId && (
          <div className="submit-success">
            <div className="submit-success-icon">🎉</div>
            <div>
              <strong>Complaint {successId} submitted!</strong>
              <p>Status is set to <span className="badge badge-pending">Pending</span>. You'll be notified when it updates.</p>
              <div className="submit-success-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('/complaints')}>
                  View My Complaints →
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setSuccessId(null)}>
                  Submit Another
                </button>
              </div>
            </div>
          </div>
        )}

        {serverError && (
          <div className="error-message"><span>❌</span><span>{serverError}</span></div>
        )}

        {!successId && (
          <form className="complaint-form" onSubmit={handleSubmit} noValidate>

            {/* Title */}
            <div className="form-group">
              <label htmlFor="title">Complaint Title</label>
              <input
                type="text" id="title" name="title"
                placeholder="e.g. Broken fan in hostel room"
                value={form.title} onChange={handleChange}
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <p className="field-error">{errors.title}</p>}
            </div>

            {/* Category — pill selector */}
            <div className="form-group">
              <label>Complaint Category</label>
              <div className="category-pills">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.value}
                    type="button"
                    className={`category-pill${form.category === cat.value ? ' selected' : ''}`}
                    onClick={() => handleCategorySelect(cat.value)}
                  >
                    <span>{cat.icon}</span> {cat.value}
                  </button>
                ))}
              </div>
              {errors.category && <p className="field-error">{errors.category}</p>}
            </div>

            {/* Location */}
            <div className="form-group">
              <label htmlFor="location">📍 Campus Location</label>
              <input
                type="text" id="location" name="location"
                placeholder="e.g. Block B, Room 204"
                value={form.location} onChange={handleChange}
                className={errors.location ? 'error' : ''}
              />
              {errors.location && <p className="field-error">{errors.location}</p>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description" name="description"
                placeholder="Describe the problem in detail — what happened, since when, how severe..."
                value={form.description} onChange={handleChange}
                className={errors.description ? 'error' : ''}
                rows={5}
              />
              <div className="form-char-count">{form.description.length} chars</div>
              {errors.description && <p className="field-error">{errors.description}</p>}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <><span className="btn-spinner" /> Submitting…</> : '📤 Submit Complaint'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => { setForm(EMPTY_FORM); setErrors({}) }}>
                Clear
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default SubmitComplaint
