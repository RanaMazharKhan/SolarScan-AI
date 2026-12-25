// Thermal Photo Analysis uploader — premium dropzone UI, upload logic unchanged
import React, { useRef, useState } from 'react'
import { api } from '../api/client'
import { validateImageFile } from '../utils/validators'
import FeedbackBanner from './FeedbackBanner'
import { Arrow } from './Reveal'

export default function ThermalUploader({ reference, onUploaded }) {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  function acceptFile(chosen) {
    setUploaded(false)
    setError('')
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    if (!chosen) {
      setFile(null)
      setPreviewUrl('')
      return
    }
    const problem = validateImageFile(chosen)
    if (problem) {
      setError(problem)
      setFile(null)
      setPreviewUrl('')
      return
    }
    setFile(chosen)
    setPreviewUrl(URL.createObjectURL(chosen))
  }

  function handleSelect(e) {
    acceptFile(e.target.files[0] || null)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    acceptFile((e.dataTransfer.files && e.dataTransfer.files[0]) || null)
  }

  function removeFile() {
    acceptFile(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  async function handleUpload() {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('modality', 'THERMAL')
      const record = await api.post('/api/inspections/' + reference + '/images/', formData, true)
      setUploaded(true)
      if (onUploaded) onUploaded(record)
    } catch (err) {
      setError('Alert: this thermal image could not be uploaded or read. It may be damaged or in a format SolarScan cannot open. Please try again or choose a different thermal image.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="uploader-card">
      <div className="uploader-strip">
        <img src="/images/upload-thermal.jpg" alt="" loading="lazy" />
        <span className="free-chip">Free</span>
      </div>
      <div className="uploader-body">
        <h3>Thermal Photo Analysis</h3>
        <p className="page-note">Thermal camera image of the same panel. A normal photo cannot be used as a thermal image.</p>
        <div
          className={'dropzone' + (dragOver ? ' drag-over' : '')}
          role="button"
          tabIndex={0}
          aria-label="Choose a thermal image"
          onClick={() => inputRef.current && inputRef.current.click()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current && inputRef.current.click() } }}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <span className="dz-icon" aria-hidden="true">⬆</span>
          <strong>Drop panel photos here, or tap to browse</strong>
          <span>JPG or PNG, up to 10 MB</span>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleSelect}
          aria-label="Choose a thermal image"
          style={{ display: 'none' }}
        />
        {file && (
          <div className="file-row">
            {previewUrl && <img src={previewUrl} alt="Preview of the selected thermal panel" />}
            <div className="file-meta">
              <strong>{file.name}</strong>
              <span>{(file.size / 1024).toFixed(0)} KB</span>
            </div>
            <button type="button" className="remove-btn" onClick={removeFile}>Remove</button>
          </div>
        )}
        <FeedbackBanner type="error" message={error} onClose={() => setError('')} />
        {uploaded && <FeedbackBanner type="success" message="Thermal image uploaded and attached to this inspection." />}
        <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" disabled={!file || uploading} onClick={handleUpload}>
            {uploading ? 'Uploading…' : 'Upload thermal image'} <Arrow />
          </button>
          {error && file && (
            <button type="button" className="btn btn-secondary" onClick={handleUpload}>Retry upload</button>
          )}
        </div>
      </div>
    </section>
  )
}
