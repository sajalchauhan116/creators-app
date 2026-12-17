import { useEffect, useState } from 'react'
import { AlertTriangle, Check, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function LogoMark({ size = 20 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size, borderRadius: size * 0.3 }}>
      <span />
    </span>
  )
}

export function Avatar({ src, initials = '', name = '', size = 28, className = '', tone = 'gray' }) {
  const [failed, setFailed] = useState(false)
  const fallback = initials || name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
  if (src && !failed) {
    return (
      <span className={`avatar ${className}`} style={{ width: size, height: size }}>
        <img src={src} alt={name} onError={() => setFailed(true)} />
      </span>
    )
  }
  return (
    <span
      className={`avatar avatar--${tone} ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.36) }}
    >
      {fallback}
    </span>
  )
}

export function Spinner({ size = 13 }) {
  return <span className="spinner" style={{ width: size, height: size }} aria-hidden="true" />
}

export function ToastHost() {
  const { toast, dismissToast } = useApp()
  if (!toast) return null
  return (
    <div className={`toast ${toast.tone === 'error' ? 'toast--error' : ''} ${toast.tone === 'dark' ? 'toast--dark' : ''}`} role="status">
      {toast.tone === 'error' ? (
        <AlertTriangle size={14} strokeWidth={2.2} />
      ) : toast.tone === 'dark' ? null : (
        <Check size={14} strokeWidth={2.6} />
      )}
      <span>{toast.message}</span>
      {toast.actionLabel && (
        <button
          type="button"
          className="toast__action"
          onClick={() => {
            toast.onAction?.()
            dismissToast()
          }}
        >
          {toast.actionLabel}
        </button>
      )}
      {toast.dismissible && (
        <button type="button" className="toast__close" onClick={dismissToast} aria-label="Dismiss">
          <X size={13} />
        </button>
      )}
    </div>
  )
}

export function ModalShell({ children, onClose, className = '', width = 560, labelledBy }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
      <div className={`modal-card ${className}`} style={{ maxWidth: width }} role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        {children}
      </div>
    </div>
  )
}
