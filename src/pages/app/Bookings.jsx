import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Video,
  Phone,
  CalendarDays,
  Clock,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Globe,
  Copy,
  MoreHorizontal,
  Check,
  X,
  AlertTriangle,
  CalendarClock,
  Bell,
  Megaphone,
  Wallet,
} from 'lucide-react'
import AppShell from '../../components/AppShell'
import { Avatar, ModalShell } from '../../components/UI'
import { BRAND_REQUESTS, DEFAULT_REQUESTS, DEFAULT_UPCOMING } from '../../data'
import { useApp } from '../../context/AppContext'

const STATS = [
  { label: 'Total live streams', value: '1,000' },
  { label: 'Total video calls', value: '1,000' },
  { label: 'Total audio calls', value: '1,000' },
  { label: 'Total bookings', value: '1,000' },
]

function TypeIcon({ type }) {
  return type === 'Voice' ? <Phone size={12} strokeWidth={2} /> : <Video size={12} strokeWidth={2} />
}

function formatNumber(n) {
  return n.toLocaleString('en-IN')
}

function currency(n) {
  return `₹${formatNumber(n)}`
}

function StatCards() {
  return (
    <div className="stats-grid">
      {STATS.map((s) => (
        <div className="stat-card" key={s.label}>
          <div className="stat-card__box">
            <div className="stat-card__label">
              <span className="stat-card__icon"><Wallet size={11} strokeWidth={2} /></span>
              {s.label}
            </div>
            <div className="stat-card__value">{s.value}</div>
          </div>
          <div className="stat-card__trend">
            <span className="trend-up">
              <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true"><path d="M1 8l3.2-3.4 2.2 1.8L10.6 1.6M8 1.6h2.8v2.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              +12
            </span>
            <span className="trend-text">from last week</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function RequestCard({ request, onView, onAccept, onDecline, highlighted }) {
  return (
    <article className={`request-card ${highlighted ? 'request-card--active' : ''}`}>
      <div className="request-card__head">
        <div className="request-card__person">
          <Avatar src={request.avatar} initials={request.initials} name={request.name} size={28} />
          <div>
            <div className="request-card__name-row">
              <span className="request-card__name">{request.name}</span>
              <span className="request-card__type">
                <TypeIcon type={request.type} /> {request.type} · {request.duration} min
              </span>
            </div>
            <div className="request-card__meta">
              {request.handle} · {request.meta}
            </div>
          </div>
        </div>
        <div className="request-card__price-col">
          <div className="request-card__price">{currency(request.price)}</div>
          <span className="respond-pill">
            <Clock size={10} strokeWidth={2.1} /> Respond in {request.respondIn}
          </span>
        </div>
      </div>

      <div className="request-card__when">
        <CalendarDays size={13} strokeWidth={1.8} />
        <span>{request.day} · {request.time}</span>
      </div>
      {request.note && (
        <div className="request-card__note">
          <Clock size={10} strokeWidth={2} />
          {request.note}
        </div>
      )}
      <p className="request-card__message">{request.message}</p>

      <div className="request-card__footer">
        <button type="button" className="text-link" onClick={onView}>
          View details <ChevronRight size={12} strokeWidth={2} />
        </button>
        <div className="request-card__actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={onDecline}>Decline</button>
          <button type="button" className="btn btn--dark btn--sm" onClick={onAccept}>Accept</button>
        </div>
      </div>
    </article>
  )
}

function NextCallCard({ upcoming, callState, setCallState, showToast }) {
  const next = upcoming[0]
  if (!next) {
    return (
      <div className="next-call next-call--empty">
        <div className="next-call__top"><span className="next-call__pill">Next call</span></div>
        <div className="next-call__empty-text">No calls scheduled yet.</div>
      </div>
    )
  }
  const rightLabel =
    callState === 'scheduled' ? 'in 2h 15m' : callState === 'joinWindow' ? 'in 8 min' : 'Started 2 min ago'

  const onMainAction = () => {
    if (callState === 'scheduled') {
      setCallState('joinWindow')
    } else if (callState === 'joinWindow') {
      setCallState('live')
    } else {
      setCallState('scheduled')
      showToast({ message: 'Call ended with Kabir Singh', tone: 'dark', duration: 2600 })
    }
  }

  return (
    <div className={`next-call ${callState === 'live' ? 'next-call--live' : ''}`}>
      <div className="next-call__top">
        <span className="next-call__pill">
          {callState === 'live' ? 'Live now' : 'Next call'}
        </span>
        <span className="next-call__time-left">{rightLabel}</span>
      </div>
      <div className="next-call__person">
        <Avatar src={next.avatar} initials={next.initials} name={next.name} size={30} tone="dark" />
        <div>
          <div className="next-call__name">{next.name}</div>
          <div className="next-call__meta">Today · 4:00 PM · {next.type} · {next.duration} min</div>
        </div>
      </div>
      <button
        type="button"
        className={`next-call__button ${callState !== 'scheduled' ? (callState === 'live' ? 'next-call__button--red' : 'next-call__button--white') : ''}`}
        onClick={onMainAction}
        title={callState === 'scheduled' ? 'Preview the join window' : undefined}
      >
        {callState === 'scheduled' ? 'Opens at 3:50 PM' : callState === 'joinWindow' ? 'Join call' : 'Join now'}
      </button>
      <div className="next-call__helper">
        {callState === 'scheduled'
          ? 'You can join 10 minutes before the call.'
          : callState === 'joinWindow'
            ? 'Check your camera and mic in the lobby before Kabir joins.'
            : 'Kabir is waiting for you.'}
      </div>
    </div>
  )
}

function RequestSidePanel({ request, onClose, onDecline, onAccept }) {
  return (
    <div className="side-panel-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <aside className="side-panel" role="dialog" aria-modal="true" aria-label={`${request.name} request details`}>
        <div className="side-panel__scroll">
          <header className="side-panel__head">
            <Avatar src={request.avatar} initials={request.initials} name={request.name} size={44} />
            <div className="side-panel__head-text">
              <div className="side-panel__name">{request.name}</div>
              <div className="side-panel__handle">{request.handle} · {request.fanSince}</div>
              <div className="side-panel__pills">
                <span className="soft-pill">{request.meta}</span>
                <span className="respond-pill"><Clock size={10} strokeWidth={2.1} /> Respond in {request.respondIn}</span>
              </div>
            </div>
            <button type="button" className="icon-button side-panel__close" onClick={onClose} aria-label="Close details">
              <X size={18} strokeWidth={1.7} />
            </button>
          </header>

          <div className="side-panel__divider" />

          <div className="detail-row">
            <span className="detail-row__icon"><Video size={14} strokeWidth={1.8} /></span>
            <div>
              <div className="detail-row__label">Call</div>
              <div className="detail-row__value">{request.type} call · {request.duration} min</div>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-row__icon"><CalendarDays size={14} strokeWidth={1.8} /></span>
            <div>
              <div className="detail-row__label">When</div>
              <div className="detail-row__value">{request.timeLong} IST</div>
              <div className="detail-row__sub">
                {request.note || `Requested for ${request.day} · ${request.time}`}
              </div>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-row__icon"><Wallet size={14} strokeWidth={1.8} /></span>
            <div>
              <div className="detail-row__label">Payment</div>
              <div className="detail-row__value">{currency(request.price)} paid</div>
              <div className="detail-row__sub">
                Held safely until you accept. Refunded to {request.name.split(' ')[0]} automatically if you decline.
              </div>
            </div>
          </div>

          <div className="message-box">
            <div className="message-box__label">Message from {request.name.split(' ')[0]}</div>
            <p>{request.fullMessage}</p>
          </div>
        </div>

        <footer className="side-panel__footer">
          <button type="button" className="btn btn--outline-red btn--sm side-panel__btn" onClick={onDecline}>Decline</button>
          <button type="button" className="btn btn--dark btn--sm side-panel__btn" onClick={onAccept}>Accept</button>
        </footer>
      </aside>
    </div>
  )
}

function DeclineModal({ request, onClose, onConfirm }) {
  const [reason, setReason] = useState("I'm not available then")
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const firstName = request.name.split(' ')[0]
  const reasons = ["I'm not available then", 'Not something I offer', 'Fully booked this week']

  return (
    <ModalShell onClose={onClose} labelledBy="decline-title">
      <div className="modal-head">
        <div>
          <h2 id="decline-title" className="modal-title">Decline {firstName}&apos;s request?</h2>
          <p className="modal-subtitle">
            {request.day} · {request.time.split(' – ')[0]} · {request.type} · {request.duration} min · {currency(request.price)}
          </p>
        </div>
        <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close">
          <X size={17} strokeWidth={1.8} />
        </button>
      </div>

      <div className="modal-field">
        <label className="field-label">Reason</label>
        <div className="chip-wrap">
          {reasons.map((r) => (
            <button
              key={r}
              type="button"
              className={`choice-chip ${reason === r ? 'choice-chip--active' : ''}`}
              onClick={() => setReason(r)}
            >
              {r}
            </button>
          ))}
          <button
            type="button"
            className={`choice-chip ${!reasons.includes(reason) ? 'choice-chip--active' : ''}`}
            onClick={() => setReason('Other')}
          >
            Other
          </button>
        </div>
      </div>

      <div className="modal-field">
        <label className="field-label" htmlFor="decline-message">
          Message for {firstName} <span className="optional">(optional)</span>
        </label>
        <p className="modal-help">{firstName} will see this. A short note on why helps.</p>
        <div className="textarea-wrap">
          <textarea
            id="decline-message"
            className="textarea"
            value={message}
            maxLength={300}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${firstName}, I'm travelling that day — would love to chat another time!”`}
          />
          <span className="char-count">{message.length} / 300</span>
        </div>
      </div>

      <label className="checkbox-row">
        <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
        <span className="fake-checkbox">{sendLink && <Check size={11} strokeWidth={2.6} />}</span>
        <span>
          <span className="checkbox-row__title">Send my booking link so {firstName} can pick another time</span>
          <span className="checkbox-row__sub">They&apos;ll see your open times for the next 30 days.</span>
        </span>
      </label>

      <div className="info-banner">
        <CalendarDays size={13} strokeWidth={1.8} />
        <span>{firstName} gets {request.audience === 'brands' ? 'their' : 'her'} {currency(request.price)} back automatically. The slot opens up for others.</span>
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn--outline" onClick={onClose}>Cancel</button>
        <button type="button" className="btn btn--red" onClick={() => onConfirm({ reason, message, sendLink })}>
          Decline request
        </button>
      </div>
    </ModalShell>
  )
}

function CancelAllModal({ count, onClose, onConfirm }) {
  return (
    <ModalShell onClose={onClose} labelledBy="cancel-all-title" width={470}>
      <div className="modal-head">
        <div>
          <h2 id="cancel-all-title" className="modal-title">Cancel all upcoming calls?</h2>
          <p className="modal-subtitle">Fans are refunded automatically and notified.</p>
        </div>
        <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close">
          <X size={17} strokeWidth={1.8} />
        </button>
      </div>
      <p className="cancel-all-desc">
        This will cancel {count} upcoming call{count === 1 ? '' : 's'}. Your fans will get their payment back and a link to pick another time.
      </p>
      <div className="info-banner">
        <CalendarDays size={13} strokeWidth={1.8} />
        <span>You can always reopen your hours later — nothing is permanent.</span>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn--outline" onClick={onClose}>Keep calls</button>
        <button type="button" className="btn btn--red" onClick={onConfirm}>Cancel all calls</button>
      </div>
    </ModalShell>
  )
}

function FirstTimeIntro({ onSetup }) {
  return (
    <>
      <header className="page-head">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">Get booked for 1:1 calls by fans and brands.</p>
        </div>
      </header>

      <section className="intro-hero">
        <div className="intro-hero__rings" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="intro-hero__copy">
          <div className="intro-hero__eyebrow">BOOKINGS · 1:1 CALLS</div>
          <h2>Get paid for your time,<br />and let brands come to you</h2>
          <p>
            Fans book paid video or voice calls with you. Brands book calls to talk
            collabs. You set the hours and prices — and approve every request.
          </p>
          <button type="button" className="btn btn--white" onClick={onSetup}>
            Set up bookings <ArrowUpRight size={14} strokeWidth={2} />
          </button>
          <div className="intro-hero__fineprint">Takes about 3 minutes. Nothing goes live until you share your link.</div>
        </div>
        <div className="intro-hero__visual" aria-hidden="true">
          <div className="intro-booking-card">
            <div className="intro-booking-card__top">
              <Avatar initials="P" name="Priya Sharma" size={24} tone="light" />
              <div>
                <div className="intro-booking-card__name">Priya Sharma</div>
                <div className="intro-booking-card__meta">Video · 30 min · Thu 4:00 PM</div>
              </div>
              <strong>₹1,500</strong>
            </div>
            <div className="intro-booking-card__actions">
              <span className="intro-mini-btn">Decline</span>
              <span className="intro-mini-btn intro-mini-btn--dark">Accept</span>
            </div>
          </div>
          <div className="intro-collab-pill">
            <Megaphone size={11} strokeWidth={2} /> Nike wants a collab call
          </div>
        </div>
      </section>

      <section className="get-started-card">
        <div className="get-started-card__head">
          <span>GET STARTED · 2 STEPS + 2 s OPTIONAL</span>
          <div className="get-started-progress">
            <span className="progress-bar"><i /><i /></span>
            0 of 2 done
          </div>
        </div>
        <div className="get-started-card__grid">
          <div className="get-started-step">
            <span className="step-num">1</span>
            <h3>Set your hours &amp; prices</h3>
            <p>Pick when people can book you and what each call costs — all on one page.</p>
            <button type="button" className="btn btn--dark btn--sm" onClick={onSetup}>
              <CalendarClock size={13} strokeWidth={1.9} /> Set hours &amp; prices
            </button>
          </div>
          <div className="get-started-step">
            <span className="step-num">2</span>
            <h3>
              Let AI take brand calls <span className="soft-pill soft-pill--tiny">Optional</span>
            </h3>
            <p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default function Bookings() {
  const navigate = useNavigate()
  const {
    setupDone,
    setSetupDone,
    requests,
    setRequests,
    brandRequests,
    setBrandRequests,
    upcoming,
    setUpcoming,
    callState,
    setCallState,
    showToast,
  } = useApp()

  const [panelId, setPanelId] = useState(null)
  const [declineId, setDeclineId] = useState(null)
  const [menuId, setMenuId] = useState(null)
  const [copied, setCopied] = useState(false)
  const [acceptedNotice, setAcceptedNotice] = useState(null)
  const [acted, setActed] = useState(false)
  const [cancelAllOpen, setCancelAllOpen] = useState(false)
  const [audience, setAudience] = useState('fans')

  const displayedRequests = audience === 'fans' ? requests : brandRequests
  const panelRequest = useMemo(() => displayedRequests.find((r) => r.id === panelId), [displayedRequests, panelId])
  const declineRequest = useMemo(() => displayedRequests.find((r) => r.id === declineId), [displayedRequests, declineId])

  useEffect(() => {
    if (!menuId) return
    const close = () => setMenuId(null)
    window.addEventListener('click', close)
    return () => window.removeEventListener('click', close)
  }, [menuId])

  const goSetup = () => {
    setSetupDone(true)
    navigate('/app/availability')
  }

  const acceptRequest = (request) => {
    const isBrand = request.audience === 'brands'
    const previousRequests = isBrand ? brandRequests : requests
    const setRequestList = isBrand ? setBrandRequests : setRequests
    const previousUpcoming = upcoming
    setRequestList((list) => list.filter((r) => r.id !== request.id))
    setUpcoming((list) => [
      ...list,
      {
        id: request.id,
        name: request.name,
        initials: request.name.split(' ').map((p) => p[0]).join('').slice(0, 2),
        avatar: request.avatar,
        dateTop: request.day.split(',')[0].toUpperCase(),
        dateNum: request.day.split(' ')[2],
        time: request.time,
        type: request.type,
        typeIcon: request.type === 'Voice' ? 'phone' : 'video',
        duration: request.duration,
        price: request.price,
        startsLabel: '',
      },
    ])
    setPanelId(null)
    setAcceptedNotice(request.id)
    setActed(true)
    showToast({
      message: `Request accepted · ${request.name.split(' ')[0]} is booked for ${request.day} · ${request.time}`,
      actionLabel: 'Undo',
      onAction: () => {
        setRequestList(previousRequests)
        setUpcoming(previousUpcoming)
        setAcceptedNotice(null)
        setActed(false)
      },
    })
  }

  const declinRequest = (request, details) => {
    const isBrand = request.audience === 'brands'
    const previousRequests = isBrand ? brandRequests : requests
    const setRequestList = isBrand ? setBrandRequests : setRequests
    setRequestList((list) => list.filter((r) => r.id !== request.id))
    setDeclineId(null)
    setPanelId(null)
    setActed(true)
    showToast({
      message: `Request declined · ${request.name.split(' ')[0]} is refunded ${currency(request.price)}`,
      actionLabel: 'Undo',
      onAction: () => {
        setRequestList(previousRequests)
        setActed(false)
      },
    })
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText('https://creator.link/aisha')
    } catch {
      /* clipboard may be unavailable */
    }
    setCopied(true)
    showToast({ message: 'Booking link copied', duration: 2000 })
    setTimeout(() => setCopied(false), 1800)
  }

  if (!setupDone) {
    return (
      <AppShell>
        <FirstTimeIntro onSetup={goSetup} />
      </AppShell>
    )
  }

  return (
    <AppShell mainClassName="app-main--relative">
      <header className="page-head">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <div className="page-head-actions">
          <button type="button" className="btn btn--outline btn--md" onClick={() => navigate('/app/availability')}>
            <CalendarDays size={14} strokeWidth={1.8} /> Manage availability &amp; Pricing
          </button>
          <button
            type="button"
            className="btn btn--dark btn--md"
            onClick={() => {
              try { navigator.clipboard?.writeText('https://creator.link/aisha/brand-call') } catch { /* ignore */ }
              showToast({ message: 'Brand call link copied — share it with the brand', duration: 2600 })
            }}
          >
            <Phone size={13} strokeWidth={1.9} /> Schedule a brand call
          </button>
        </div>
      </header>

      <StatCards />

      <div className="bookings-body">
        <div className="bookings-left">
          <div className="audience-row">
            <div className="audience-tabs" role="tablist" aria-label="Request audience">
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'brands'}
                className={`audience-tab ${audience === 'brands' ? 'audience-tab--active' : ''}`}
                onClick={() => { setAudience('brands'); setPanelId(null) }}
              >
                Brands
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'fans'}
                className={`audience-tab ${audience === 'fans' ? 'audience-tab--active' : ''}`}
                onClick={() => { setAudience('fans'); setPanelId(null) }}
              >
                Fans
              </button>
            </div>
            <button type="button" className="text-link text-link--muted">
              Past calls <ChevronRight size={12} strokeWidth={2} />
            </button>
          </div>

          <div className="section-head">
            <div className="section-head__title">
              NEEDS YOUR RESPONSE
              <span className="count-chip">{displayedRequests.length}</span>
            </div>
            <div className="section-head__note">Unanswered requests expire after 48h, or 2h before the call</div>
          </div>

          <div className="request-list">
            {displayedRequests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                highlighted={panelId === request.id || (displayedRequests.length === 2 && request.id === displayedRequests[0].id)}
                onView={() => setPanelId(request.id)}
                onAccept={() => acceptRequest(request)}
                onDecline={() => { setPanelId(null); setDeclineId(request.id) }}
              />
            ))}
            {displayedRequests.length === 0 && (
              <div className="empty-card">
                <div className="empty-card__icon"><Check size={16} strokeWidth={2} /></div>
                <div>
                  <div className="empty-card__title">You&apos;re all caught up</div>
                  <div className="empty-card__sub">
                    New {audience === 'brands' ? 'brand' : 'fan'} requests will show up here.
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="section-head section-head--upcoming">
            <div className="section-head__title">
              UPCOMING
              <span className="count-chip">{upcoming.length}</span>
            </div>
          </div>

          <div className="upcoming-list">
            {upcoming.map((item) => {
              const isNext = item.id === upcoming[0]?.id
              return (
                <div className="upcoming-row" key={item.id}>
                  <div className="date-block">
                    <span className="date-block__top">{item.dateTop}</span>
                    <span className="date-block__num">{item.dateNum}</span>
                  </div>
                  <Avatar src={item.avatar} initials={item.initials} name={item.name} size={26} />
                  <div className="upcoming-row__info">
                    <div className="upcoming-row__name">{item.name}</div>
                    <div className="upcoming-row__meta">
                      <span className="inline-icon"><TypeIcon type={item.type} /></span>
                      {item.time} · {item.type} · {item.duration} min · {currency(item.price)}
                    </div>
                  </div>
                  <div className="upcoming-row__actions">
                    {isNext && callState === 'scheduled' && (
                      <span className="starts-text"><Clock size={11} strokeWidth={1.9} /> {item.startsLabel}</span>
                    )}
                    {isNext && callState === 'joinWindow' && (
                      <>
                        <span className="live-pill"><Clock size={10} strokeWidth={2} /> Starts in 8 min</span>
                        <button type="button" className="btn btn--dark btn--xs" onClick={() => setCallState('live')}>
                          <Video size={11} strokeWidth={2} /> Join
                        </button>
                      </>
                    )}
                    {isNext && callState === 'live' && (
                      <>
                        <span className="live-pill live-pill--red"><span className="live-dot" /> Live</span>
                        <button
                          type="button"
                          className="btn btn--red btn--xs"
                          onClick={() => {
                            setCallState('scheduled')
                            showToast({ message: 'Call ended with Kabir Singh', tone: 'dark', duration: 2600 })
                          }}
                        >
                          <Video size={11} strokeWidth={2} /> Join now
                        </button>
                      </>
                    )}
                    {!isNext && (
                      <button type="button" className="btn btn--outline btn--xs" onClick={() => showToast({ message: `${item.name} · ${item.day || item.dateTop} ${item.dateNum} at ${item.time}`, tone: 'dark', duration: 2600 })}>
                        Details
                      </button>
                    )}
                    {!isNext && (
                      <div className="more-menu-wrap">
                        <button
                          type="button"
                          className="icon-button icon-button--sm"
                          aria-label={`More options for ${item.name}`}
                          onClick={(e) => { e.stopPropagation(); setMenuId(menuId === item.id ? null : item.id) }}
                        >
                          <MoreHorizontal size={16} strokeWidth={1.8} />
                        </button>
                        {menuId === item.id && (
                          <div className="more-menu" onClick={(e) => e.stopPropagation()}>
                            <button type="button" onClick={() => { setMenuId(null); showToast({ message: 'Reschedule link sent', duration: 2200 }) }}>Reschedule call</button>
                            <button type="button" className="more-menu__danger" onClick={() => { setMenuId(null); showToast({ message: 'Call cancelled · refund on the way', tone: 'dark', duration: 2600 }) }}>Cancel call</button>
                            <button type="button" className="more-menu__danger more-menu__divider" onClick={() => { setMenuId(null); setCancelAllOpen(true) }}>Cancel all upcoming calls</button>
                          </div>
                        )}
                      </div>
                    )}
                    {isNext && (
                      <div className="more-menu-wrap">
                        <button
                          type="button"
                          className="icon-button icon-button--sm"
                          aria-label="More options for Kabir Singh"
                          onClick={(e) => { e.stopPropagation(); setMenuId(menuId === item.id ? null : item.id) }}
                        >
                          <MoreHorizontal size={16} strokeWidth={1.8} />
                        </button>
                        {menuId === item.id && (
                          <div className="more-menu" onClick={(e) => e.stopPropagation()}>
                            <button type="button" onClick={() => { setMenuId(null); showToast({ message: 'Reschedule link sent', duration: 2200 }) }}>Reschedule call</button>
                            <button type="button" className="more-menu__danger" onClick={() => { setMenuId(null); showToast({ message: 'Call cancelled · refund on the way', tone: 'dark', duration: 2600 }) }}>Cancel call</button>
                            <button type="button" className="more-menu__danger more-menu__divider" onClick={() => { setMenuId(null); setCancelAllOpen(true) }}>Cancel all upcoming calls</button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <aside className="bookings-right">
          {acted && (
            <>
              <div className="mini-stats-grid">
                <div className="mini-stat">
                  <div className="mini-stat__label"><Bell size={12} strokeWidth={1.8} /> Needs your response</div>
                  <div className="mini-stat__value">03</div>
                  <div className="mini-stat__sub">2 from fans · 2 from brands</div>
                </div>
                <div className="mini-stat">
                  <div className="mini-stat__label"><CalendarDays size={12} strokeWidth={1.8} /> Upcoming this week</div>
                  <div className="mini-stat__value">05</div>
                  <div className="mini-stat__sub">Next: Today, 4:00 PM</div>
                </div>
              </div>
              <div className="earned-card">
                <div className="earned-card__label"><Wallet size={12} strokeWidth={1.8} /> Earned from calls · Oct</div>
                <div className="earned-card__value">₹24,300</div>
                <div className="earned-card__trend">+18% vs September</div>
              </div>
            </>
          )}

          <NextCallCard upcoming={upcoming} callState={callState} setCallState={setCallState} showToast={showToast} />

          <div className="ai-card">
            <span className="ai-card__icon"><Sparkles size={15} strokeWidth={1.8} /></span>
            <div className="ai-card__text">
              Your AI agent spoke with <strong>2 brands — Zomato and Lenskart</strong>
            </div>
            <button type="button" className="text-link text-link--small" onClick={() => showToast({ message: '2 brand conversations ready to review', tone: 'dark', duration: 2400 })}>
              View all <ChevronRight size={11} strokeWidth={2} />
            </button>
          </div>

          {!acted && (
            <div className="booking-link-card">
              <div className="booking-link-card__title">Your booking link</div>
              <p className="booking-link-card__desc">
                One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.
              </p>
              <div className="booking-link-row">
                <span className="booking-link-url"><Globe size={13} strokeWidth={1.8} /> creator.link/aisha</span>
                <button type="button" className="btn btn--outline btn--xxs" onClick={copyLink}>
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <button type="button" className="text-link text-link--small booking-link-preview" onClick={() => showToast({ message: 'Opening your public booking page…', tone: 'dark', duration: 2200 })}>
                <ArrowUpRight size={11} strokeWidth={2} /> Preview booking page
              </button>
            </div>
          )}
        </aside>
      </div>

      {panelRequest && (
        <RequestSidePanel
          request={panelRequest}
          onClose={() => setPanelId(null)}
          onAccept={() => acceptRequest(panelRequest)}
          onDecline={() => { setPanelId(null); setDeclineId(panelRequest.id) }}
        />
      )}

      {declineRequest && (
        <DeclineModal
          request={declineRequest}
          onClose={() => setDeclineId(null)}
          onConfirm={(details) => declinRequest(declineRequest, details)}
        />
      )}

      {cancelAllOpen && (
        <CancelAllModal
          count={upcoming.length}
          onClose={() => setCancelAllOpen(false)}
          onConfirm={() => {
            const previous = upcoming
            setCancelAllOpen(false)
            setUpcoming([])
            setCallState('scheduled')
            showToast({
              message: 'All upcoming calls cancelled · Fans are refunded automatically',
              actionLabel: 'Undo',
              onAction: () => setUpcoming(previous),
            })
          }}
        />
      )}
    </AppShell>
  )
}
