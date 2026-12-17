import { LogoMark } from './UI'

export function LandingBackdrop() {
  return (
    <div className="auth-backdrop" aria-hidden="true">
      <div className="lofi-page">
        <div className="lofi-nav">
          <div className="lofi-brand">
            <span className="lofi-brand-mark" />
            creators.app
          </div>
          <div className="lofi-nav-actions">
            <span className="lofi-btn lofi-btn--ghost">Log in</span>
            <span className="lofi-btn lofi-btn--dark">Get started</span>
          </div>
        </div>
        <div className="lofi-hero">
          <div className="lofi-eyebrow">PLACEHOLDER EYEBROW TEXT</div>
          <h1>Lo-Fi Dummy Headline Goes Here</h1>
          <p>
            Placeholder supporting copy for the dummy landing page. This
            text stands in for real messaging until content is finalized.
          </p>
          <div className="lofi-hero-actions">
            <span className="lofi-btn lofi-btn--dark">Get Started</span>
            <span className="lofi-btn lofi-btn--outline">Learn More</span>
          </div>
          <div className="lofi-image">
            <span>IMAGE PLACEHOLDER</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AuthLayout({ children, cardClassName = '', wide = false }) {
  return (
    <div className={`auth-screen ${wide ? 'auth-screen--wide' : ''}`}>
      <LandingBackdrop />
      <div className="auth-fade" aria-hidden="true" />
      <div className={`auth-card ${cardClassName}`}>
        {children}
      </div>
      <div className="auth-watermark" aria-hidden="true">
        <LogoMark size={14} />
      </div>
    </div>
  )
}
