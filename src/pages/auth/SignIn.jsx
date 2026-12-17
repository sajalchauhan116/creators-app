import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Mail, Smartphone } from 'lucide-react'
import AuthLayout from '../../components/AuthLayout'
import { GoogleIcon, AppleIcon } from '../../components/SocialIcons'
import { useApp } from '../../context/AppContext'

const EXISTING_ACCOUNTS = ['aanya@example.com', 'priya@example.com', 'karina@example.com']

function isExistingEmail(email) {
  const e = email.trim().toLowerCase()
  return EXISTING_ACCOUNTS.includes(e) || e.includes('existing')
}

export default function SignIn() {
  const navigate = useNavigate()
  const { authDraft, setAuthDraft, setProfile, setSetupDone } = useApp()
  const [mode, setMode] = useState(authDraft.mode || 'email')
  const [value, setValue] = useState(mode === 'phone' ? authDraft.phone || '' : authDraft.email || '')
  const [error, setError] = useState('')

  const toggleMode = () => {
    setMode((m) => (m === 'email' ? 'phone' : 'email'))
    setValue('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = value.trim()
    if (mode === 'email') {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      if (!valid) {
        setError('Please enter a valid email address.')
        return
      }
      setError('')
      const existing = isExistingEmail(v)
      setAuthDraft({ ...authDraft, email: v, mode: 'email', isExisting: existing, phone: '' })
      navigate('/login/email')
    } else {
      const digits = v.replace(/\D/g, '')
      if (digits.length < 10) {
        setError('Please enter a valid mobile number.')
        return
      }
      setError('')
      setAuthDraft({ ...authDraft, email: '', mode: 'phone', phone: v, isExisting: false })
      navigate('/login/otp')
    }
  }

  const socialLogin = () => {
    setProfile((p) => ({ ...p, signedIn: true, firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya', email: 'aanya@example.com' }))
    setSetupDone(true)
    navigate('/app/bookings')
  }

  const errorId = 'signin-error'

  return (
    <AuthLayout>
      <div className="auth-logo-circle" aria-hidden="true" />
      <h1 className="auth-title">Welcome to Creators.app</h1>
      <p className="auth-subtitle">Please sign in or sign up below.</p>

      <form className="auth-form auth-form--signin" onSubmit={handleSubmit} noValidate>
        <div className="field-head">
          <label className="field-label" htmlFor="signin-identifier">
            {mode === 'email' ? 'Email' : 'Mobile number'}
          </label>
          <button type="button" className="toggle-link" onClick={toggleMode}>
            {mode === 'email' ? (
              <>
                <Smartphone size={13} strokeWidth={1.8} />
                Use Mobile Number
              </>
            ) : (
              <>
                <Mail size={12} strokeWidth={1.8} />
                Use Email
              </>
            )}
          </button>
        </div>
        <input
          id="signin-identifier"
          className={`text-input ${error ? 'text-input--error' : ''}`}
          type={mode === 'email' ? 'email' : 'tel'}
          inputMode={mode === 'email' ? 'email' : 'tel'}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError('')
          }}
          placeholder={mode === 'email' ? 'you@email.com' : '+91 00000 00000'}
          autoComplete={mode === 'email' ? 'email' : 'tel'}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <div className="field-error" id={errorId} role="alert">
            <AlertTriangle size={12} strokeWidth={2} />
            <span>{error}</span>
          </div>
        )}
        <button type="submit" className={`btn btn--auth ${value.trim() ? 'btn--dark' : ''}`} disabled={!value.trim()} style={{ marginTop: error ? 18 : 30 }}>
          {mode === 'email' ? 'Continue with Email' : 'Send Code'}
        </button>
      </form>

      {mode === 'email' && (
        <>
          <div className="auth-divider" />

          <div className="auth-socials">
            <button type="button" className="btn btn--social" onClick={socialLogin}>
              <GoogleIcon size={15} />
              <span>Sign in with Google</span>
            </button>
            <button type="button" className="btn btn--social" onClick={socialLogin}>
              <AppleIcon size={15} />
              <span>Sign in with Apple</span>
            </button>
            <button type="button" className="btn btn--social" onClick={socialLogin}>
              <span>Demo Login (Aanya Kapoor)</span>
            </button>
          </div>
        </>
      )}
    </AuthLayout>
  )
}
