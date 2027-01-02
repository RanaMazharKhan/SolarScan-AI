// S3-10: Annotated image viewer, bounding boxes drawn over the photo
import React, { useState } from 'react'
import { API_BASE } from '../api/client'
const CLASS_LABELS = {
  dust_soiling: 'Dust soiling',
  bird_droppings: 'Bird droppings',
  crack_physical_damage: 'Crack / physical damage',
  electrical_damage: 'Electrical damage',
  hotspot: 'Hotspot',
  diode_fault: 'Diode fault',
}

export default function DetectionViewer({ image, detections }) {
  const [naturalSize, setNaturalSize] = useState({ width: image.width || 0, height: image.height || 0 })

  function handleLoad(e) {
    setNaturalSize({ width: e.target.naturalWidth, height: e.target.naturalHeight })
  }

  const width = naturalSize.width || 1
  const height = naturalSize.height || 1

  return (
    <div>
      <div className="preview-box">
        <img src={(image.url || image.file_url || image.file || '').startsWith('http') ? (image.url || image.file_url || image.file) : API_BASE + (image.url || image.file_url || image.file || '')} alt="Annotated panel" onLoad={handleLoad} />
        {(detections || []).map((det, index) => {
          const box = det.box || []
          if (box.length !== 4) return null
          const style = {
            left: (box[0] / width) * 100 + '%',
            top: (box[1] / height) * 100 + '%',
            width: ((box[2] - box[0]) / width) * 100 + '%',
            height: ((box[3] - box[1]) / height) * 100 + '%',
          }
          const label = CLASS_LABELS[det.class_name] || det.class_name
          const confidence = det.confidence <= 1 ? Math.round(det.confidence * 100) : Math.round(det.confidence)
          return (
            <div key={index} className="bbox" style={style}>
              <span className="bbox-label">{label} · {confidence}% · AI prediction</span>
            </div>
          )
        })}
      </div>
      {(detections || []).length === 0 && (
        <p className="page-note">No detections were marked on this image.</p>
      )}
      <ul>
        {(detections || []).map((det, index) => {
          const label = CLASS_LABELS[det.class_name] || det.class_name
          const confidence = det.confidence <= 1 ? Math.round(det.confidence * 100) : Math.round(det.confidence)
          return <li key={index}>{label} — confidence {confidence}% (AI prediction)</li>
        })}
      </ul>
    </div>
  )
}
