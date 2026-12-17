import { useLocation } from 'react-router-dom'
import AppShell from '../../components/AppShell'

const TITLES = {
  '/app/messages': ['Messages', 'Chat with fans and brands in one inbox.'],
  '/app/analytics': ['Analytics', 'See how your page and calls are performing.'],
  '/app/brands': ['Brands & Work', 'Collaborations and brand deals waiting for you.'],
  '/app/dm': ['DM Automation', 'Let your AI agent handle your Instagram DMs.'],
  '/app/scheduling': ['Scheduling Posts', 'Plan and publish content across your channels.'],
  '/app/wallet': ['Wallet & Earnings', 'Track payouts and earnings from your calls.'],
  '/app/learn': ['Learn & Earn', 'Creator courses and community perks.'],
}

export default function Placeholder() {
  const { pathname } = useLocation()
  const [title, subtitle] = TITLES[pathname] || ['Creators.app', 'This section is part of the full product tour.']
  return (
    <AppShell>
      <header className="page-head">
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </header>
      <div className="placeholder-card">
        <div className="placeholder-card__title">Nothing here yet</div>
        <p>This area isn&apos;t part of the login and booking flow assignment. Head back to Bookings to explore the main flow.</p>
      </div>
    </AppShell>
  )
}
