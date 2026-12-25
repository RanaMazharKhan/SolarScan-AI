import React from 'react'
import { Link } from 'react-router-dom'
import Reveal, { Arrow } from './Reveal'

// Premium empty state for pages whose full feature arrives in a later sprint.
export default function ComingSoon({ title, text }) {
  return (
    <main className="container">
      <Reveal className="coming-soon">
        <span className="eyebrow">SolarScan</span>
        <h1>{title}</h1>
        <p className="lead">
          {text || 'This part of SolarScan is on its way. Your free RGB and thermal scans are ready today.'}
        </p>
        <p><span className="free-chip">Coming soon</span></p>
        <p style={{ marginTop: 28 }}>
          <Link className="btn btn-primary" to="/inspections/new">
            Start a free scan <Arrow />
          </Link>{' '}
          <Link className="btn btn-outline" to="/">Back to home</Link>
        </p>
      </Reveal>
    </main>
  )
}
