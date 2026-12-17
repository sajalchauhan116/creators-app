import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AuthLayout from '../../components/AuthLayout'
import { useApp } from '../../context/AppContext'

export function ResetRequest() {
  const navigate = useNavigate()
  const { authDraft, profile } = useApp()
  const email = authDraft.email || profile.email || 'aanya@example.com'

  return (
    <AuthLayout cardClassName="auth-card--compact auth-card--recovery">
      <button type="button" className="auth-back" onClick={() => navigate(-1)} aria-label="Back">
        <ArrowLeft size={16} strokeWidth={1.8} />
      </button>
      <div className="email-pill">
        <span className="email-pill__value">{email}</span>
        <button type="button" className="email-pill__edit" onClick={() => navigate('/login')}>
          Edit
        </button>
      </div>
      <h1 className="auth-section-title">Reset your password</h1>
      <p className="auth-section-subtitle">We&apos;ll send a reset link to the email above.</p>
      <button type="button" className="btn btn--auth btn--dark" onClick={() => navigate('/forgot-password/sent')}>
        Send Reset Link
      </button>
    </AuthLayout>
  )
}

export function ResetSent() {
  const navigate = useNavigate()
  const { authDraft, profile, showToast } = useApp()
  const email = authDraft.email || profile.email || 'aanya@example.com'

  return (
    <AuthLayout cardClassName="auth-card--compact auth-card--recovery auth-card--recovery-sent">
      <button type="button" className="auth-back" onClick={() => navigate('/forgot-password')} aria-label="Back">
        <ArrowLeft size={16} strokeWidth={1.8} />
      </button>
      <div className="email-pill">
        <span className="email-pill__value">{email}</span>
        <button type="button" className="email-pill__edit" onClick={() => navigate('/login')}>
          Edit
        </button>
      </div>
      <h1 className="auth-section-title">Check your inbox</h1>
      <p className="auth-section-subtitle">We&apos;ve sent a password reset link to {email}.</p>
      <button type="button" className="btn btn--auth btn--dark" onClick={() => navigate('/login')}>
        Back to Log In
      </button>
      <div className="recovery-resend">
        Didn&apos;t get it?{' '}
        <button
          type="button"
          className="link-strong"
          onClick={() => showToast({ message: 'Reset link sent again', duration: 2200 })}
        >
          Resend link
        </button>
      </div>
    </AuthLayout>
  )
}
