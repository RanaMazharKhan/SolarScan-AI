import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Arrow } from './Reveal'

export default function NavBar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 8) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function handleLogout() {
    await logout()
    setOpen(false)
    navigate('/login')
  }

  const close = () => setOpen(false)

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <Link className="brand" to="/" onClick={close}>
        <span className="mark" aria-hidden="true">✦</span> SolarScan
      </Link>
      <button
        type="button"
        className="hamburger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? '✕' : '☰'}
      </button>
      <nav className={open ? 'open' : ''}>
        {user ? (
          <>
            <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>
            <NavLink to="/inspections/new" onClick={close}>New inspection</NavLink>
            <NavLink to="/history" onClick={close}>History</NavLink>
            <NavLink to="/plans" onClick={close}>Plans</NavLink>
            <NavLink to="/compare" onClick={close}>Compare</NavLink>
            {user.role === 'TECHNICIAN' && (
              <NavLink to="/technician/status" onClick={close}>My verification</NavLink>
            )}
            {user.role === 'ADMIN' && (
              <NavLink to="/admin/verifications" onClick={close}>Admin</NavLink>
            )}
            <span className="nav-cta">
              <Link className="btn btn-primary" to="/inspections/new" onClick={close}>
                Start a free scan <Arrow />
              </Link>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>Log out</button>
            </span>
          </>
        ) : (
          <>
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/plans" onClick={close}>Plans</NavLink>
            <span className="nav-cta">
              <Link className="btn btn-outline" to="/login" onClick={close}>Log in</Link>
              <Link className="btn btn-primary" to="/register" onClick={close}>
                Start a free scan <Arrow />
              </Link>
            </span>
          </>
        )}
      </nav>
    </header>
  )
}
