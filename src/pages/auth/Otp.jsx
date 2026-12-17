import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, ArrowLeft } from 'lucide-react'
import AuthLayout from '../../components/AuthLayout'
import { useApp } from '../../context/AppContext'

export default function Otp() {
  const navigate = useNavigate()
  const { authDraft, showToast } = useApp()
  const [digits, setDigits] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(30)
  const refs = useRef([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [seconds])

  useEffect(() => {
    refs.current[0]?.focus()
  }, [])

  const code = digits.join('')

  const setDigit = (index, value) => {
    if (error) setError('')
    const clean = value.replace(/\D/g, '')
    if (!clean) {
      setDigits((d) => d.map((v, i) => (i === index ? '' : v)))
      return
    }
    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split('')
      setDigits((d) => d.map((v, i) => chars[i] ?? v))
      refs.current[Math.min(5, chars.length - 1)]?.focus()
      return
    }
    setDigits((d) => d.map((v, i) => (i === index ? clean : v)))
    if (index < 5) refs.current[index + 1]?.focus()
  }

  const onKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus()
    if (e.key === 'ArrowRight' && index < 5) refs.current[index + 1]?.focus()
  }

  const onPaste = (e) => {
    e.preventDefault()
    const text = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    const arr = Array(6).fill('')
    text.split('').forEach((ch, i) => (arr[i] = ch))
    setDigits(arr)
    refs.current[Math.min(5, text.length - 1)]?.focus()
  }

  const verify = (e) => {
    e.preventDefault()
    if (code.length < 6) return
    if (code === '000000') {
      setError('Incorrect code. Check your messages and try again.')
      return
    }
    setError('')
    navigate('/signup/profile')
  }

  const destination = authDraft.mode === 'phone' && authDraft.phone ? authDraft.phone : '+91 98765 43210'

  return (
    <AuthLayout cardClassName="auth-card--compact">
      <button type="button" className="auth-back" onClick={() => navigate(-1)} aria-label="Back">
        <ArrowLeft size={16} strokeWidth={1.8} />
      </button>
      <h1 className="auth-section-title">Enter verification code</h1>
      <p className="auth-section-subtitle">We sent a 6-digit code to {destination}.</p>

      <form onSubmit={verify} noValidate>
        <div className="otp-row" onPaste={onPaste}>
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              className={`otp-box ${error ? 'otp-box--error' : ''} ${digit ? 'otp-box--filled' : ''}`}
              value={digit}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              maxLength={6}
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>

        {error && (
          <div className="field-error field-error--small otp-error" role="alert">
            <AlertTriangle size={11} strokeWidth={2} />
            <span>{error}</span>
          </div>
        )}

        <div className="otp-resend">
          {seconds > 0 ? (
            <>
              Didn&apos;t get a code? Resend in 00:{String(seconds).padStart(2, '0')}
            </>
          ) : (
            <>
              Didn&apos;t get a code?{' '}
              <button
                type="button"
                className="link-strong"
                onClick={() => {
                  setSeconds(30)
                  showToast({ message: 'A new code is on its way', duration: 2200 })
                }}
              >
                Resend code
              </button>
            </>
          )}
        </div>

        <button type="submit" className={`btn btn--auth ${code.length === 6 ? 'btn--dark' : ''}`} disabled={code.length !== 6} style={{ marginTop: 18 }}>
          Verify
        </button>
      </form>
    </AuthLayout>
  )
}
