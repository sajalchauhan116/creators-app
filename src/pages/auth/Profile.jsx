import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Camera, Image as ImageIcon, UserRound } from 'lucide-react'
import AuthLayout from '../../components/AuthLayout'
import { ModalShell } from '../../components/UI'
import { useApp } from '../../context/AppContext'

const TAKEN_USERNAMES = ['admin', 'test', 'hello', 'creator', 'support']
const SUGGESTIONS = ['aanya.kapoor', 'aanya_k', 'lisaanya']

async function renderCroppedAvatar(src, zoom) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      try {
        const size = 320
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        const cover = Math.max(size / img.width, size / img.height) * zoom
        const w = img.width * cover
        const h = img.height * cover
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
        resolve(canvas.toDataURL('image/jpeg', 0.92))
      } catch {
        resolve(src)
      }
    }
    img.onerror = () => resolve(src)
    img.src = src
  })
}

function CropModal({ src, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1)
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    const result = await renderCroppedAvatar(src, zoom)
    setSaving(false)
    onSave(result)
  }

  return (
    <ModalShell onClose={onCancel} width={430} labelledBy="crop-title" className="crop-modal">
      <h2 id="crop-title" className="crop-title">Crop your photo</h2>
      <p className="crop-subtitle">For best results, use a PNG or JPG image at least 300 × 300px.</p>

      <div className="crop-stage">
        <img src={src} alt="Photo to crop" style={{ transform: `scale(${zoom})` }} />
        <span className="crop-circle" aria-hidden="true" />
      </div>

      <div className="crop-slider-row">
        <ImageIcon size={14} strokeWidth={1.7} />
        <input
          type="range"
          min="1"
          max="2.4"
          step="0.01"
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom photo"
        />
        <ImageIcon size={18} strokeWidth={1.7} />
      </div>

      <div className="crop-actions">
        <button type="button" className="crop-cancel" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn--dark crop-save" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : 'Save Photo'}
        </button>
      </div>
    </ModalShell>
  )
}

function UploadFailedModal({ onCancel, onRetry }) {
  return (
    <ModalShell onClose={onCancel} width={430} labelledBy="upload-failed-title" className="crop-modal">
      <h2 id="upload-failed-title" className="crop-title">Upload failed</h2>
      <p className="crop-subtitle">Check your connection and try again.</p>
      <div className="upload-failed-box">
        <span className="upload-failed-icon"><AlertTriangle size={18} strokeWidth={1.9} /></span>
        <span className="upload-failed-text">Upload failed</span>
      </div>
      <div className="crop-actions">
        <button type="button" className="crop-cancel" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn--dark crop-save" onClick={onRetry}>Try Again</button>
      </div>
    </ModalShell>
  )
}

export default function Profile() {
  const navigate = useNavigate()
  const { authDraft, profile, setProfile } = useApp()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [avatar, setAvatar] = useState(null)
  const [photoError, setPhotoError] = useState('')
  const [cropSrc, setCropSrc] = useState(null)
  const [uploadFailed, setUploadFailed] = useState(false)
  const [failedSimulated, setFailedSimulated] = useState(false)
  const fileInput = useRef(null)

  const cleanUsername = username.trim().toLowerCase()
  const usernameTaken = cleanUsername && TAKEN_USERNAMES.includes(cleanUsername)
  const usernameBadFormat = cleanUsername && !/^[a-z0-9._]{3,}$/.test(cleanUsername)
  const usernameError = usernameTaken
    ? 'This username is already taken.'
    : usernameBadFormat
      ? 'Use 3+ lowercase letters, numbers, dots or underscores.'
      : ''

  const fieldsValid = !!(firstName.trim() && lastName.trim() && cleanUsername && !usernameError)
  const ready = fieldsValid && !!avatar

  const openPicker = () => fileInput.current?.click()

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const okType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
    if (!okType || file.size > 5 * 1024 * 1024) {
      setPhotoError('A profile photo is required')
      return
    }
    if (file.name.toLowerCase().includes('fail')) {
      setFailedSimulated(true)
      setUploadFailed(true)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setPhotoError('')
      setCropSrc(String(reader.result))
    }
    reader.onerror = () => setUploadFailed(true)
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!fieldsValid) return
    if (!avatar) {
      setPhotoError('A profile photo is required')
      return
    }
    setProfile({
      ...profile,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanUsername,
      email: authDraft.email || profile.email,
      avatar,
      signedIn: true,
    })
    navigate('/signup/website')
  }

  return (
    <AuthLayout cardClassName="auth-card--profile">
      <h1 className="auth-title auth-title--profile">Complete your profile</h1>
      <p className="auth-subtitle">This is how fans will see you.</p>

      <form className="profile-form" onSubmit={submit} noValidate>
        <div className="avatar-upload-wrap">
          <button
            type="button"
            className={`avatar-upload ${photoError ? 'avatar-upload--error' : ''}`}
            onClick={openPicker}
            aria-label={avatar ? 'Replace photo' : 'Upload photo'}
          >
            {avatar ? (
              <img src={avatar} alt="Profile preview" />
            ) : (
              <span className="avatar-upload__placeholder">
                <UserRound size={27} strokeWidth={1.6} />
              </span>
            )}
            {!avatar && (
              <span className="avatar-upload__badge">
                <Camera size={10} strokeWidth={2.4} />
              </span>
            )}
          </button>
          <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleFile} />
          {avatar && (
            <button type="button" className="replace-photo" onClick={openPicker}>
              Replace Photo
            </button>
          )}
          {photoError && (
            <div className="field-error field-error--small photo-error" role="alert">
              <AlertTriangle size={11} strokeWidth={2} />
              <span>{photoError}</span>
            </div>
          )}
        </div>

        <div className="name-row">
          <div className="form-field">
            <label className="field-label" htmlFor="first-name">First Name</label>
            <input
              id="first-name"
              className="text-input text-input--sm"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              autoComplete="given-name"
            />
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="last-name">Last Name</label>
            <input
              id="last-name"
              className="text-input text-input--sm"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              autoComplete="family-name"
            />
          </div>
        </div>

        <div className="form-field">
          <label className="field-label" htmlFor="username">Username</label>
          <input
            id="username"
            className={`text-input text-input--sm ${usernameError ? 'text-input--error' : ''}`}
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
            placeholder="Choose a username"
            autoComplete="username"
            aria-invalid={!!usernameError}
            aria-describedby={usernameError ? 'username-error' : 'username-preview'}
          />
          {usernameError && (
            <div className="username-error-block">
              <div className="field-error field-error--small" id="username-error" role="alert">
                <AlertTriangle size={11} strokeWidth={2} />
                <span>{usernameError}</span>
              </div>
              {usernameTaken && (
                <div className="username-suggestions">
                  <span>Try:</span>
                  {SUGGESTIONS.map((s) => (
                    <button type="button" key={s} className="suggestion-chip" onClick={() => setUsername(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="username-preview" id="username-preview">
            creators.app/{cleanUsername || 'username'}
          </div>
        </div>

        <button
          type="submit"
          className={`btn btn--auth btn--purple ${ready ? '' : 'btn--disabled-purple'}`}
          disabled={!fieldsValid}
        >
          Continue
        </button>
      </form>

      {cropSrc && (
        <CropModal
          src={cropSrc}
          onCancel={() => setCropSrc(null)}
          onSave={(result) => {
            setAvatar(result)
            setPhotoError('')
            setCropSrc(null)
          }}
        />
      )}

      {uploadFailed && (
        <UploadFailedModal
          onCancel={() => {
            setUploadFailed(false)
            if (!avatar) setPhotoError('A profile photo is required')
          }}
          onRetry={() => {
            setUploadFailed(false)
            if (failedSimulated) {
              setFailedSimulated(false)
              openPicker()
            } else {
              openPicker()
            }
          }}
        />
      )}
    </AuthLayout>
  )
}
