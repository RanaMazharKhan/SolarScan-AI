import React from 'react'
import { Link } from 'react-router-dom'
import Reveal, { Arrow } from './Reveal'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal className="footer-cta">
          <h2>Ready to see your panel&rsquo;s health?</h2>
          <Link className="btn btn-light" to="/register">
            Start a free scan <Arrow />
          </Link>
        </Reveal>
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
              <span className="mark" aria-hidden="true">✦</span> SolarScan
            </Link>
            <p className="footer-blurb">
              AI-based solar panel defect inspection for Pakistani rooftops — dust to
              hotspots, from a single photo. Both scans are completely free.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <ul>
              <li><Link to="/inspections/new">RGB Analysis</Link></li>
              <li><Link to="/inspections/new">Thermal Analysis</Link></li>
              <li><Link to="/plans">Plans</Link></li>
              <li><Link to="/">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><Link to="/">About</Link></li>
              <li><Link to="/">Contact</Link></li>
              <li><Link to="/register">For Technicians</Link></li>
              <li><Link to="/register">For Companies</Link></li>
            </ul>
          </div>
          <div>
            <h5>Account</h5>
            <ul>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/history">History</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SolarScan. Made in Lahore, Pakistan.</span>
          <span>RGB + Thermal scans — free for every home.</span>
        </div>
      </div>
      <div className="footer-watermark" aria-hidden="true">SOLARSCAN</div>
    </footer>
  )
}
