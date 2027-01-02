// S3-2: Multi-RGB upload, several photos with per-file preview and remove
import React, { useState } from 'react'
import { api } from '../api/client'
import { validateImageFile } from '../utils/validators'
import FeedbackBanner from './FeedbackBanner'

export default function MultiRgbUploader({ reference, onUploaded }) {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  function handleSelect(e) {
    const chosen = Array.from(e.target.files || [])
    const next = []
    chosen.forEach((file) => {
      const problem = validateImageFile(file)
      if (problem) {
        setError(file.name + ': ' + problem)
        return
      }
      next.push({ file, previewUrl: URL.createObjectURL(file), status: 'Ready' })
    })
    setItems((prev) => [...prev, ...next])
  }

  function handleRemove(index) {
    setItems((prev) => {
      const copy = [...prev]
      URL.revokeObjectURL(copy[index].previewUrl)
      copy.splice(index, 1)
      return copy
    })
  }

  async function handleUploadAll() {
    setUploading(true)
    setError('')
    const updated = [...items]
    for (let i = 0; i < updated.length; i++) {
      if (updated[i].status === 'Uploaded') continue
      try {
        const formData = new FormData()
        formData.append('file', updated[i].file)
        formData.append('modality', 'RGB')
        const record = await api.post('/api/inspections/' + reference + '/images/', formData, true)
        updated[i] = { ...updated[i], status: 'Uploaded' }
        if (onUploaded) onUploaded(record)
      } catch (err) {
        updated[i] = { ...updated[i], status: 'Failed — please retry' }
        setError('One or more images could not be uploaded. Failed files are marked below.')
      }
      setItems([...updated])
    }
    setUploading(false)
  }

  return (
    <section className="card">
      <h3>Add several RGB photos</h3>
      <input type="file" accept=".jpg,.jpeg,.png" multiple onChange={handleSelect} aria-label="Choose RGB images" />
      <FeedbackBanner type="error" message={error} onClose={() => setError('')} />
      <div className="grid" style={{ marginTop: 12 }}>
        {items.map((item, index) => (
          <div key={index} className="card">
            <img src={item.previewUrl} alt={'Selected panel photo ' + (index + 1)} style={{ width: '100%', borderRadius: 8 }} />
            <p>{item.file.name}</p>
            <p className="page-note">Status: {item.status}</p>
            <button type="button" className="btn btn-secondary btn-small" onClick={() => handleRemove(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      {items.length > 0 && (
        <button type="button" className="btn btn-primary" disabled={uploading} onClick={handleUploadAll}>
          {uploading ? 'Uploading…' : 'Upload all images'}
        </button>
      )}
    </section>
  )
}
