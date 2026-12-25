// Registration page — premium card design, form logic unchanged
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { api } from '../api/client'
import { validateRegisterForm, hasErrors } from '../utils/validators'
import FeedbackBanner from '../components/FeedbackBanner'
import { Arrow } from '../components/Reveal'

const ROLES = [
  { value: 'OWNER', title: 'Solar panel owner', text: 'Check my own rooftop panels' },
  { value: 'TECHNICIAN', title: 'Technician', text: 'Inspect panels for clients' },
]

export default function Register() {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'OWNER' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [banner, setBanner] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value }
    setForm(next)
    setTouched({ ...touched, [e.target.name]: true })
    setErrors(validateRegisterForm(next))
  }

  function selectRole(value) {
    const next = { ...form, role: value }
    setForm(next)
    setTouched({ ...touched, role: true })
    setErrors(validateRegisterForm(next))
  }

  const formInvalid = hasErrors(validateRegisterForm(form))

  async function handleSubmit(e) {
    e.preventDefault()
    const currentErrors = validateRegisterForm(form)
    setErrors(currentErrors)
    setTouched({ name: true, email: true, password: true, role: true })
    if (hasErrors(currentErrors)) return
    setSubmitting(true)
    setBanner(null)
    try {
      await api.post('/api/auth/register/', form)
      setBanner({ type: 'success', message: 'Your account has been created. You can now log in.' })
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      if (err.data && typeof err.data === 'object') {
        const serverErrors = {}
        Object.keys(err.data).forEach((key) => {
          if (Array.isArray(err.data[key])) serverErrors[key] = err.data[key][0]
        })
        if (Object.keys(serverErrors).length > 0) setErrors(serverErrors)
      }
      setBanner({ type: 'error', message: 'We could not create your account. Please check the highlighted fields and try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  function fieldError(name) {
    return touched[name] && errors[name] ? <p className="field-error">{errors[name]}</p> : null
  }

  return (
    <main className="auth-page">
      <div className="container narrow">
        <motion.div
          className="auth-card"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="eyebrow">Get started — free</span>
          <h1>Create your account</h1>
          <p className="page-note">
            Registration is open to everyone. Both RGB and thermal scans are completely free.
          </p>
          <FeedbackBanner type={banner && banner.type} message={banner && banner.message} onClose={() => setBanner(null)} />
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" type="text" autoComplete="name"
                placeholder="Your full name" value={form.name} onChange={handleChange} />
              {fieldError('name')}
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email"
                placeholder="you@example.com" value={form.email} onChange={handleChange} />
              {fieldError('email')}
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" autoComplete="new-password"
                placeholder="At least 8 characters" value={form.password} onChange={handleChange} />
              {fieldError('password')}
            </div>
            <div className="form-field">
              <label>I am a</label>
              <div className="role-pills" role="radiogroup" aria-label="I am a">
                {ROLES.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    role="radio"
                    aria-checked={form.role === role.value}
                    className={'role-pill' + (form.role === role.value ? ' selected' : '')}
                    onClick={() => selectRole(role.value)}
                  >
                    <strong>{role.title}</strong>
                    <span>{role.text}</span>
                  </button>
                ))}
              </div>
              {fieldError('role')}
            </div>
            <div className="auth-submit">
              <button type="submit" className="btn btn-primary" disabled={formInvalid || submitting}>
                {submitting ? 'Creating account…' : 'Create account'} <Arrow />
              </button>
            </div>
          </form>
          <p className="auth-alt">Already have an account? <Link to="/login">Log in</Link></p>
        </motion.div>
      </div>
    </main>
  )
}
