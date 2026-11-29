// S1-5, S1-7, S1-9: Registration page with inline validation and feedback
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import { validateRegisterForm, hasErrors } from '../utils/validators'
import FeedbackBanner from '../components/FeedbackBanner'

export default function Register() {
  const navigate = useNavigate()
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
    <main className="container narrow">
      <h1>Create your SolarScan account</h1>
      <p className="page-note">Registration is open to everyone. Fill in the fields below to get started.</p>
      <FeedbackBanner type={banner && banner.type} message={banner && banner.message} onClose={() => setBanner(null)} />
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
          {fieldError('name')}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {fieldError('email')}
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
          {fieldError('password')}
        </div>
        <div className="form-field">
          <label htmlFor="role">I am a</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option value="OWNER">Solar panel owner</option>
            <option value="TECHNICIAN">Technician</option>
          </select>
          {fieldError('role')}
        </div>
        <button type="submit" className="btn btn-primary" disabled={formInvalid || submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="page-note">Already have an account? <Link to="/login">Log in</Link></p>
    </main>
  )
}
