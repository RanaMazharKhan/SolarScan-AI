// S1-9: Success and error feedback banners in plain, non-technical words
import React from 'react'

export default function FeedbackBanner({ type, message, onClose }) {
  if (!message) return null
  const className = type === 'success' ? 'banner banner-success' : type === 'info' ? 'banner banner-info' : 'banner banner-error'
  const icon = type === 'success' ? '✓' : type === 'info' ? 'ℹ' : '⚠'
  return (
    <div className={className} role="alert">
      <span aria-hidden="true">{icon}</span> {message}
      {onClose && (
        <button type="button" className="banner-close" onClick={onClose} aria-label="Dismiss message">
          ×
        </button>
      )}
    </div>
  )
}
