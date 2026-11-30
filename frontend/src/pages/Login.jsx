// S1-11: Login page with a generic error and logout handled by AuthContext
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLoginForm, hasErrors } from '../utils/validators'
import FeedbackBanner from '../components/FeedbackBanner'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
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
    <main className="container narrow">
      <h1>Log in to SolarScan</h1>
      <FeedbackBanner type={banner && banner.type} message={banner && banner.message} onClose={() => setBanner(null)} />
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p className="page-note">New to SolarScan? <Link to="/register">Create an account</Link></p>
    </main>
  )
}
