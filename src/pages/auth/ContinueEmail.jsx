import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import AuthLayout from '../../components/AuthLayout'
import { useApp } from '../../context/AppContext'

function passwordIsStrong(pw) {
  return pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)
}

export default function ContinueEmail() {
  const navigate = useNavigate()
  const { authDraft, setAuthDraft, setProfile, setSetupDone, showToast } = useApp()
  const email = authDraft.email || 'aanya@example.com'
  const existing = authDraft.isExisting
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  const strong = passwordIsStrong(password)

  const submit = (e) => {
    e.preventDefault()
    if (existing) {
      if (!password) return
      if (password.length < 6 || password.toLowerCase() === 'wrong') {
        setError('Incorrect password. Try again or reset it.')
        return
      }
      setError('')
      setProfile((p) => ({
        ...p,
        email,
        signedIn: true,
        firstName: 'Aanya',
        lastName: 'Kapoor',
        username: 'aanya',
      }))
      setSetupDone(true)
      navigate('/app/bookings')
    } else {
      setTouched(true)
      if (!strong) {
        setError('Password must be 8+ characters and include a letter, a number, and a symbol.')
        return
      }
      setError('')
      setAuthDraft({ ...authDraft, email, isExisting: false })
      showToast({ message: 'Verification code sent', duration: 2200 })
      navigate('/login/otp')
    }
  }

  const liveError =
    existing
      ? error
      : touched || password
        ? password && !strong
          ? 'Password must be 8+ characters and include a letter, a number, and a symbol.'
          : ''
        : ''

  const disabled = existing ? !password : !strong

  return (
    <AuthLayout cardClassName="auth-card--compact">
      <button type="button" className="auth-back" onClick={() => navigate('/login')} aria-label="Back">
        <ArrowLeft size={16} strokeWidth={1.8} />
      </button>
      <div className="email-pill">
        <span className="email-pill__value">{email}</span>
        <button type="button" className="email-pill__edit" onClick={() => navigate('/login')}>
          Edit
        </button>
      </div>

      <h1 className="auth-section-title">{existing ? 'Enter your password' : 'Create a password'}</h1>
      <p className="auth-section-subtitle">
        {existing ? 'Welcome back! Enter your password to continue.' : "You're creating a new Creators.app account."}
      </p>

      <form onSubmit={submit} noValidate>
        <div className="password-field">
          <input
            className={`text-input ${liveError ? 'text-input--error' : ''}`}
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (error) setError('')
            }}
            onBlur={() => setTouched(true)}
            placeholder={existing ? 'Enter your password' : 'Create a password'}
            autoComplete={existing ? 'current-password' : 'new-password'}
            aria-label={existing ? 'Password' : 'Create a password'}
            aria-invalid={!!liveError}
            aria-describedby={liveError ? 'password-error' : 'password-help'}
            autoFocus
          />
          <button
            type="button"
            className="eye-button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
          >
            {show ? <EyeOff size={16} strokeWidth={1.7} /> : <Eye size={16} strokeWidth={1.7} />}
          </button>
        </div>

        {liveError ? (
          <div className="field-error field-error--small" id="password-error" role="alert">
            <AlertTriangle size={11} strokeWidth={2} />
            <span>{liveError}</span>
          </div>
        ) : (
          !existing && (
            <div className="field-help" id="password-help">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </div>
          )
        )}

        {existing && (
          <div className="forgot-row">
            <button type="button" className="link-strong" onClick={() => navigate('/forgot-password')}>
              Forgot password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className={`btn btn--auth ${!disabled ? 'btn--dark' : ''}`}
          disabled={disabled}
          style={{ marginTop: existing ? (liveError ? 18 : 26) : liveError ? 16 : 22 }}
        >
          {existing ? 'Log in' : 'Create Account'}
        </button>
      </form>
    </AuthLayout>
  )
}
