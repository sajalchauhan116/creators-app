import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  Image as ImageIcon,
  Send,
  Lock,
  Users,
  Link2,
  Sparkles,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

const COLORS = [
  { id: 'purple', label: 'Purple', hex: '#5B3DF5' },
  { id: 'charcoal', label: 'Charcoal', hex: '#17181B' },
  { id: 'orange', label: 'Orange', hex: '#F26A1B' },
  { id: 'red', label: 'Red', hex: '#E6372C' },
]

const FONTS = [
  { id: 'Geist', label: 'Geist', stack: "'Geist', 'Inter', sans-serif" },
  { id: 'Figtree', label: 'Figtree', stack: "'Figtree', 'Inter', sans-serif" },
  { id: 'DM Sans', label: 'DM Sans', stack: "'DM Sans', 'Inter', sans-serif" },
  { id: 'Urbanist', label: 'Urbanist', stack: "'Urbanist', 'Inter', sans-serif" },
]

export default function Website() {
  const navigate = useNavigate()
  const { profile, setSetupDone } = useApp()
  const [color, setColor] = useState('purple')
  const [font, setFont] = useState('Geist')

  const accent = COLORS.find((c) => c.id === color)?.hex || '#5B3DF5'
  const fontStack = FONTS.find((f) => f.id === font)?.stack || FONTS[0].stack
  const username = profile.username || 'aanya'

  const finish = () => {
    setSetupDone(false)
    navigate('/app/bookings')
  }

  return (
    <div className="website-page">
      <header className="website-head">
        <h1>Here&apos;s your website</h1>
        <p>Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="website-grid">
        <div className="website-left">
          <div className="browser-frame" style={{ '--site-accent': accent, fontFamily: fontStack }}>
            <div className="browser-chrome">
              <span className="browser-dots"><i /><i /><i /></span>
              <span className="browser-address">creators.app/{username}</span>
            </div>
            <div className="site-preview">
              <div className="site-nav">
                <div className="site-nav-links">
                  <span className="site-nav-active">Home</span>
                  <span>Exclusive</span>
                </div>
                <div className="site-nav-right">
                  <span>Log in</span>
                  <button type="button" tabIndex={-1} className="site-join">Join</button>
                  <Send size={11} strokeWidth={1.8} />
                </div>
              </div>

              <div className="site-columns">
                <aside className="site-profile">
                  <div className="site-cover">
                    <svg viewBox="0 0 220 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                      <defs>
                        <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7d84a8" />
                          <stop offset="45%" stopColor="#f4b09a" />
                          <stop offset="72%" stopColor="#f7d5b5" />
                          <stop offset="100%" stopColor="#5a5f78" />
                        </linearGradient>
                      </defs>
                      <rect width="220" height="190" fill="url(#sunset)" />
                      <ellipse cx="112" cy="110" rx="70" ry="7" fill="#5b5165" opacity=".65" />
                      <path d="M132 104c8-20 15-36 25-46 4-4 9-4 9 2 0 7-6 9-11 16-5 7-9 17-10 28z" fill="#231f2b" />
                      <path d="M126 105c-4-13-2-24 5-34 6-9 17-16 26-21 4-2 7 2 4 5-8 7-16 12-21 22-4 8-4 17-2 27z" fill="#231f2b" />
                      <path d="M120 106c-6-12-18-15-24-26-5-10-7-24-4-38 1-5 6-5 6 1 0 11 4 20 10 26 7 7 17 9 22 21 3 7 2 14 0 18z" fill="#231f2b" />
                      <circle cx="159" cy="57" r="8" fill="#231f2b" />
                      <path d="M101 106c-12 0-21-6-29-14-3-3-7 0-5 4 5 10 16 16 29 18z" fill="#231f2b" />
                      <path d="M97 108c16 1 30 2 43 0l14 20H92z" fill="#231f2b" opacity=".85" />
                    </svg>
                  </div>
                  <div className="site-avatar-ring">
                    <img src="/avatars/maya.jpg" alt="Maya Chen" />
                  </div>
                  <div className="site-name">
                    Maya Chen <BadgeCheck size={11} strokeWidth={2} fill="#8b5cf6" color="#fff" />
                  </div>
                  <p className="site-bio">
                    “Yoga teacher &amp; wellness coach — slow living, honest food, good company.”
                  </p>
                  <div className="site-cta-row">
                    <button type="button" tabIndex={-1} className="site-btn-primary">Email creator</button>
                    <button type="button" tabIndex={-1} className="site-btn-outline">Connect</button>
                  </div>
                  <div className="site-highlights">
                    <div className="site-mini-title">Highlights</div>
                    <div className="site-highlight-strip">
                      <span /><span /><span /><span /><span />
                    </div>
                  </div>
                </aside>

                <section className="site-feed">
                  <div className="site-pills">
                    <span className="site-pill-active">All</span>
                    <span>Members Only</span>
                    <span>Public</span>
                  </div>
                  <div className="site-feed-label">Recent</div>
                  <div className="site-post-meta">
                    <Sparkles size={9} /> Pinned · 1w ago
                  </div>
                  <div className="site-collage">
                    <div className="site-tile site-tile--big"><ImageIcon size={14} /></div>
                    <div className="site-tile"><ImageIcon size={12} /></div>
                    <div className="site-tile"><ImageIcon size={12} /></div>
                    <div className="site-tile"><ImageIcon size={12} /></div>
                    <div className="site-tile site-tile--dark">+3</div>
                  </div>
                  <div className="site-caption">Sunday market haul + what&apos;s in my studio bag this week</div>
                  <div className="site-time">21h ago</div>
                  <p className="site-post-text">
                    Three things I wish someone had told me before my first year of teaching yoga: your body will not look like your student&apos;s bodies, rest is a practice not a reward, and the...
                  </p>
                  <div className="site-more">see more</div>
                  <div className="site-time">2d ago</div>
                  <div className="site-collage site-collage--tall">
                    <div className="site-tile site-tile--big"><ImageIcon size={14} /></div>
                    <div className="site-tile"><ImageIcon size={12} /></div>
                    <div className="site-tile"><ImageIcon size={12} /></div>
                  </div>
                  <div className="site-caption">Studio closed</div>
                  <div className="site-time">4d ago</div>
                </section>

                <aside className="site-side">
                  <div className="site-event">
                    <span className="site-event-pill">UPCOMING EVENT</span>
                    <h4>Live Q&amp;A: Building a Slow Morning Routine</h4>
                    <button type="button" tabIndex={-1}>Set Reminder</button>
                  </div>
                  <div className="site-subs-head">
                    <span>Subscriptions</span>
                    <span className="site-viewall">View all</span>
                  </div>
                  <div className="site-sub-card">
                    <div className="site-sub-name">Community</div>
                    <div className="site-sub-price">₹199 <small>/mo</small></div>
                    <div className="site-sub-desc">Community posts &amp; lives</div>
                    <button type="button" tabIndex={-1} className="site-sub-btn">Subscribe</button>
                  </div>
                  <div className="site-sub-card">
                    <div className="site-sub-name">Inner Circle</div>
                    <div className="site-sub-price">₹599 <small>/mo</small></div>
                    <div className="site-sub-desc">1:1 check-ins + bonus</div>
                    <button type="button" tabIndex={-1} className="site-sub-btn">Subscribe</button>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <div className="website-cta">
            <button type="button" className="btn btn--purple-solid" onClick={finish}>
              Complete Building the Website
            </button>
            <button type="button" className="btn btn--outline" onClick={finish}>
              Skip to Dashboard
            </button>
          </div>
        </div>

        <aside className="website-right">
          <div className="customize-card">
            <h2>Make it yours</h2>
            <p className="customize-sub">Pick a look for your site. You can change this anytime.</p>

            <div className="customize-label">Color</div>
            <div className="swatch-row">
              {COLORS.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  className={`swatch-item ${color === c.id ? 'swatch-item--active' : ''}`}
                  onClick={() => setColor(c.id)}
                  aria-pressed={color === c.id}
                >
                  <span className="swatch-circle" style={{ background: c.hex }} />
                  <span className="swatch-label">{c.label}</span>
                </button>
              ))}
            </div>

            <div className="customize-label" style={{ marginTop: 20 }}>Font</div>
            <div className="font-list">
              {FONTS.map((f) => (
                <button
                  type="button"
                  key={f.id}
                  className={`font-option ${font === f.id ? 'font-option--active' : ''}`}
                  onClick={() => setFont(f.id)}
                  aria-pressed={font === f.id}
                >
                  <span className="font-aa" style={{ fontFamily: f.stack }}>Aa</span>
                  <span style={{ fontFamily: f.stack }}>{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="website-features">
            <div className="website-feature">
              <Lock size={16} strokeWidth={1.7} />
              <span>Post exclusive content for your subscribers</span>
            </div>
            <div className="website-feature">
              <Users size={16} strokeWidth={1.7} />
              <span>Sell memberships &amp; one-off unlocks</span>
            </div>
            <div className="website-feature">
              <Link2 size={16} strokeWidth={1.7} />
              <span>Replace every other bio link with this one</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
