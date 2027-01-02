// New Inspection — premium pathway cards + upload flow, logic unchanged
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import ConsentNotice from '../components/ConsentNotice'
import RgbUploader from '../components/RgbUploader'
import MultiRgbUploader from '../components/MultiRgbUploader'
import ThermalUploader from '../components/ThermalUploader'
import UploadSummary from '../components/UploadSummary'
import FeedbackBanner from '../components/FeedbackBanner'
import Reveal, { Arrow } from '../components/Reveal'

const PATHWAYS = [
  { value: 'RGB', icon: '◎', label: 'RGB only', text: 'Normal photos of the panels. Dust, cracks and droppings check — free.' },
  { value: 'THERMAL', icon: '◉', label: 'Thermal only', text: 'Thermal camera images of the panels. Hotspot check — free.' },
  { value: 'BOTH', icon: '✦', label: 'Both', text: 'RGB photos and thermal images together for the deepest check — free.' },
]

export default function NewInspection() {
  const navigate = useNavigate()
  const [pathway, setPathway] = useState('RGB')
  const [inspection, setInspection] = useState(null)
  const [consented, setConsented] = useState(false)
  const [images, setImages] = useState([])
  const [error, setError] = useState('')
  const [creating, setCreating] = useState(false)
  const [analysing, setAnalysing] = useState(false)

  async function handleCreate() {
    setCreating(true)
    setError('')
    try {
      const created = await api.post('/api/inspections/', { pathway })
      setInspection(created)
    } catch (e) {
      setError('We could not start a new inspection. Please try again.')
    } finally {
      setCreating(false)
    }
  }

  function handleUploaded(record) {
    setImages((prev) => [...prev, record])
  }

  async function handleAnalyse() {
    setAnalysing(true)
    setError('')
    try {
      await api.post('/api/inspections/' + inspection.reference + '/analyze/')
      navigate('/inspections/' + inspection.reference + '/results')
    } catch (e) {
      setError('Analysis could not be started. Please make sure you have agreed to the data-use notice and added at least one image.')
      setAnalysing(false)
    }
  }

  const showRgb = pathway === 'RGB' || pathway === 'BOTH'
  const showThermal = pathway === 'THERMAL' || pathway === 'BOTH'

  return (
    <main className="container">
      <Reveal className="page-head">
        <span className="eyebrow">New inspection — free</span>
        <h1>One photo in. One health score out.</h1>
        <p className="lead">
          Choose your scan type, add your panel images, and SolarScan AI does the rest.
          Both RGB and thermal scans are completely free.
        </p>
      </Reveal>
      <FeedbackBanner type="error" message={error} onClose={() => setError('')} />
      {!inspection && (
        <Reveal>
          <section>
            <h3 style={{ fontSize: 24 }}>Choose what you want to check</h3>
            <div className="pathway-options">
              {PATHWAYS.map((option) => (
                <label
                  key={option.value}
                  className={'pathway-option' + (pathway === option.value ? ' selected' : '')}
                >
                  <input
                    type="radio"
                    name="pathway"
                    value={option.value}
                    checked={pathway === option.value}
                    onChange={() => setPathway(option.value)}
                  />
                  <span className="pathway-check" aria-hidden="true">
                    {pathway === option.value ? '✓' : ''}
                  </span>
                  <span className="pathway-icon" aria-hidden="true">{option.icon}</span>
                  <strong>{option.label}</strong>
                  <span className="page-note">{option.text}</span>
                  <p style={{ margin: '14px 0 0' }}><span className="free-chip">Free</span></p>
                </label>
              ))}
            </div>
            <button type="button" className="btn btn-primary" disabled={creating} onClick={handleCreate}>
              {creating ? 'Starting…' : 'Start inspection'} <Arrow />
            </button>
          </section>
        </Reveal>
      )}
      {inspection && (
        <>
          <p className="ref-pill">Inspection reference <span>{inspection.reference}</span></p>
          <ConsentNotice reference={inspection.reference} onAgreed={() => setConsented(true)} />
          {consented && (
            <>
              <div className={'upload-grid' + (showRgb && showThermal ? '' : ' single')}>
                {showRgb && (
                  <RgbUploader reference={inspection.reference} onUploaded={handleUploaded} />
                )}
                <MultiRgbUploader reference={inspection.reference} onUploaded={handleUploaded} />
                {showThermal && (
                  <ThermalUploader reference={inspection.reference} onUploaded={handleUploaded} />
                )}
              </div>
              <UploadSummary images={images} />
              <button
                type="button"
                className="btn btn-primary"
                disabled={images.length === 0 || analysing}
                onClick={handleAnalyse}
              >
                {analysing ? 'Analysing…' : 'Analyse my images'} <Arrow />
              </button>
            </>
          )}
        </>
      )}
    </main>
  )
}
