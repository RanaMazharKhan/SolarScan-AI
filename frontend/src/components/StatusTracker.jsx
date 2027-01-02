// S3-5: Live inspection status tracker with a failure banner
import React, { useEffect, useState } from 'react'
import { api } from '../api/client'
import FeedbackBanner from './FeedbackBanner'

const STEPS = ['RECEIVED', 'PROCESSING', 'COMPLETED']

export default function StatusTracker({ reference, onFinished }) {
  const [status, setStatus] = useState('RECEIVED')
  const [error, setError] = useState('')

  useEffect(() => {
    let stopped = false
    let timer = null

    async function poll() {
      try {
        const data = await api.get('/api/inspections/' + reference + '/')
        if (stopped) return
        setStatus(data.status)
        if (data.status === 'COMPLETED' || data.status === 'FAILED') {
          if (onFinished) onFinished(data.status)
          return
        }
        timer = setTimeout(poll, 3000)
      } catch (e) {
        if (!stopped) {
          setError('We could not check the status just now. We will keep trying.')
          timer = setTimeout(poll, 5000)
        }
      }
    }

    poll()
    return () => {
      stopped = true
      if (timer) clearTimeout(timer)
    }
  }, [reference])

  const currentIndex = STEPS.indexOf(status)

  return (
    <section className="card">
      <h3>Inspection status</h3>
      <FeedbackBanner type="error" message={error} onClose={() => setError('')} />
      {status === 'FAILED' ? (
        <FeedbackBanner
          type="error"
          message="This inspection could not be completed. Your images are saved — please try the analysis again, or start a new inspection if the problem continues."
        />
      ) : (
        <ul className="status-steps">
          {STEPS.map((step, index) => (
            <li key={step} className={index < currentIndex || status === 'COMPLETED' && index <= currentIndex ? 'done' : index === currentIndex ? 'active' : ''}>
              {index < currentIndex || status === 'COMPLETED' ? '✓ ' : ''}{step.charAt(0) + step.slice(1).toLowerCase()}
              {index === currentIndex && status !== 'COMPLETED' ? ' — in progress' : ''}
            </li>
          ))}
        </ul>
      )}
      <p className="page-note">Current status: <strong>{status}</strong></p>
    </section>
  )
}
