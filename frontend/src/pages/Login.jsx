// Login page — premium card design, form logic unchanged
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { validateLoginForm, hasErrors } from '../utils/validators'
import FeedbackBanner from '../components/FeedbackBanner'
import { Arrow } from '../components/Reveal'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const reduce = useReducedMotion()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [banner, setBanner] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value }
    setForm(next)
    setErrors(validateLoginForm(next))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const currentErrors = validateLoginForm(form)
    setErrors(currentErrors)
    if (hasErrors(currentErrors)) return
    setSubmitting(true)
    setBanner(null)
    try {
      await login(form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      // Generic message on purpose: never reveal which field was wrong
      setBanner({ type: 'error', message: 'Invalid email or password.' })
    } finally {
      setSubmitting(false)
    }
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
          <span className="eyebrow">Your account</span>
          <h1>Welcome back</h1>
          <p className="page-note">Log in to continue your free panel inspections.</p>
          <FeedbackBanner type={banner && banner.type} message={banner && banner.message} onClose={() => setBanner(null)} />
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email"
                placeholder="you@example.com" value={form.email} onChange={handleChange} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password"
                placeholder="Your password" value={form.password} onChange={handleChange} />
              {errors.password && <p className="field-error">{errors.password}</p>}
            </div>
            <div className="auth-submit">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Logging in…' : 'Log in'} <Arrow />
              </button>
            </div>
          </form>
          <p className="auth-alt">New here? <Link to="/register">Create an account</Link></p>
        </motion.div>
      </div>
    </main>
  )
}
