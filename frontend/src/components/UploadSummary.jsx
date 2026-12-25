// Upload summary — files attached to the inspection by modality
import React from 'react'

export default function UploadSummary({ images }) {
  const rgb = (images || []).filter((img) => img.modality === 'RGB')
  const thermal = (images || []).filter((img) => img.modality === 'THERMAL')

  function renderList(title, list) {
    return (
      <div>
        <h4>{title} ({list.length})</h4>
        {list.length === 0 ? (
          <p className="page-note">No files added yet.</p>
        ) : (
          <ul className="summary-list">
            {list.map((img, index) => (
              <li key={img.id || index}>
                {img.file_name || img.file || 'Image ' + (index + 1)}
                {img.status ? ' — ' + img.status : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <section className="card">
      <h3>Files attached to this inspection</h3>
      <div className="summary-grid">
        {renderList('RGB images', rgb)}
        {renderList('Thermal images', thermal)}
      </div>
    </section>
  )
}
