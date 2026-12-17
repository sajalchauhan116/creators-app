import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Video, Phone, X, Bell, BellRing } from 'lucide-react'
import AppShell from '../../components/AppShell'
import { Avatar } from '../../components/UI'
import { AVATARS } from '../../data'
import { useApp } from '../../context/AppContext'

export default function Home() {
  const navigate = useNavigate()
  const { profile, callState, setCallState, showToast } = useApp()
  const [dismissed, setDismissed] = useState(false)
  useEffect(() => {
    setDismissed(false)
  }, [callState])

  const notificationVisible =
    !dismissed && (callState === 'joinWindow' || callState === 'live')

  return (
    <AppShell mainClassName="app-main--relative">
      <div className="home-page">
        <header className="page-head">
          <div>
            <h1 className="page-title">Good afternoon, {profile.firstName || 'Aanya'}</h1>
            <p className="page-subtitle">Here&apos;s what&apos;s happening with your page today.</p>
          </div>
        </header>

        <div className="home-skeleton-stats">
          {[0, 1, 2, 3].map((i) => (
            <div className="home-skeleton-stat" key={i}>
              <span className="sk-line sk-line--short" />
              <span className="sk-block" />
            </div>
          ))}
        </div>

        <div className="home-skeleton-panels">
          {[0, 1].map((i) => (
            <div className="home-skeleton-panel" key={i}>
              <span className="sk-line" style={{ width: '68%', height: 8 }} />
              <span className="sk-line" style={{ width: '82%' }} />
              <span className="sk-line" style={{ width: '73%' }} />
              <span className="sk-line" style={{ width: '84%', background: '#ECECEF' }} />
              <span className="sk-line" style={{ width: '56%' }} />
            </div>
          ))}
        </div>
      </div>

      {notificationVisible && callState === 'joinWindow' && (
        <div className="call-notification" role="status">
          <div className="call-notification__top">
            <Avatar src={AVATARS.kabir} initials="K" size={34} name="Kabir Singh" />
            <div className="call-notification__body">
              <div className="call-notification__eyebrow">
                <Bell size={10} strokeWidth={2} /> STARTS IN 10 MIN
              </div>
              <div className="call-notification__title">Your call with Kabir is coming up</div>
              <div className="call-notification__sub">Kabir Singh · Video · 30 min</div>
            </div>
            <button type="button" className="icon-button" onClick={() => setDismissed(true)} aria-label="Dismiss notification">
              <X size={15} />
            </button>
          </div>
          <div className="call-notification__actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                setDismissed(true)
                showToast({ message: 'We’ll remind you again in 5 minutes', tone: 'dark', duration: 2600 })
              }}
            >
              Remind me in 5 min
            </button>
            <button
              type="button"
              className="btn btn--dark btn--sm"
              onClick={() => {
                setCallState('live')
                navigate('/app/bookings')
              }}
            >
              <Video size={13} /> Open lobby
            </button>
          </div>
        </div>
      )}

      {notificationVisible && callState === 'live' && (
        <div className="call-notification call-notification--live" role="status">
          <div className="call-notification__top">
            <Avatar src={AVATARS.kabir} initials="K" size={34} name="Kabir Singh" />
            <div className="call-notification__body">
              <div className="call-notification__eyebrow call-notification__eyebrow--live">
                <span className="live-dot" /> LIVE NOW
              </div>
              <div className="call-notification__title">Kabir is waiting — your call has started</div>
              <div className="call-notification__sub">Kabir Singh · Video · 30 min</div>
            </div>
            <button type="button" className="icon-button" onClick={() => setDismissed(true)} aria-label="Dismiss notification">
              <X size={15} />
            </button>
          </div>
          <div className="call-notification__actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => setDismissed(true)}
            >
              Dismiss
            </button>
            <button
              type="button"
              className="btn btn--red btn--sm"
              onClick={() => {
                setDismissed(true)
                showToast({ message: 'Joining call with Kabir Singh…', duration: 3000 })
                setCallState('scheduled')
              }}
            >
              <Phone size={13} /> Join now
            </button>
          </div>
        </div>
      )}

      {callState === 'scheduled' && (
        <button
          type="button"
          className="call-demo-hint"
          onClick={() => {
            setCallState('joinWindow')
            navigate('/app/home')
          }}
          title="Preview the upcoming call notification"
        >
          <BellRing size={13} /> Preview call notification
        </button>
      )}
    </AppShell>
  )
}
