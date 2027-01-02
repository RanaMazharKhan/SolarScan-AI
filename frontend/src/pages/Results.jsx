// S3-10: Results page, annotated gallery with detections grouped by image
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api/client'
import DetectionViewer from '../components/DetectionViewer'
import StatusTracker from '../components/StatusTracker'
import FeedbackBanner from '../components/FeedbackBanner'

export default function Results() {
  const { reference } = useParams()
  const [results, setResults] = useState(null)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadResults() {
    try {
      const data = await api.get('/api/inspections/' + reference + '/results/')
      setResults(data)
      setError('')
    } catch (e) {
      setError('Results are not ready yet. If the inspection is still processing, please wait a moment.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadResults()
  }, [reference])

  function handleFinished(newStatus) {
    setStatus(newStatus)
    if (newStatus === 'COMPLETED') loadResults()
  }

  return (
    <main className="container">
      <h1>Results — {reference}</h1>
      <StatusTracker reference={reference} onFinished={handleFinished} />
      <FeedbackBanner type="error" message={error} onClose={() => setError('')} />
      {loading && <p className="page-note">Loading results…</p>}
      {results && (
        <>
          {results.health_score !== undefined && results.health_score !== null && (
            <section className="card">
              <h3>Panel health score (estimate)</h3>
              <p className="score-big">{results.health_score}</p>
              <p className="page-note">This score is an AI estimate, not a certified inspection result.</p>
            </section>
          )}
          {(results.images || []).map((image, index) => (
            <section className="card" key={image.image_id || index}>
              <h3>{image.modality} image {index + 1}</h3>
              <DetectionViewer image={image} detections={image.detections || []} />
            </section>
          ))}
          {(!results.images || results.images.length === 0) && (
            <p className="page-note">No analysed images are available for this inspection yet.</p>
          )}
        </>
      )}
      <p><Link to="/history">Back to my history</Link></p>
    </main>
  )
}
