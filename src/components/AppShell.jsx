import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Home,
  CalendarDays,
  MessageCircle,
  BarChart3,
  Megaphone,
  Zap,
  CalendarClock,
  Wallet,
  GraduationCap,
  ChevronRight,
  ChevronsUpDown,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Avatar, LogoMark } from './UI'

const NAV_GROUPS = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Home', icon: Home, to: '/app/home' },
      { label: 'Bookings', icon: CalendarDays, to: '/app/bookings', match: ['/app/bookings', '/app/availability'] },
      { label: 'Messages', icon: MessageCircle, to: '/app/messages' },
      { label: 'Analytics', icon: BarChart3, to: '/app/analytics' },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: Megaphone, to: '/app/brands', badge: 3 },
      { label: 'DM Automation', icon: Zap, to: '/app/dm' },
      { label: 'Scheduling Posts', icon: CalendarClock, to: '/app/scheduling' },
    ],
  },
  {
    title: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: Wallet, to: '/app/wallet' },
      { label: 'Learn & Earn', icon: GraduationCap, to: '/app/learn' },
    ],
  },
]

export default function AppShell({ children, mainClassName = '' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { requestLeave, profile } = useApp()

  const go = (path) => {
    if (path === location.pathname) return
    requestLeave(path, navigate)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button type="button" className="brand" onClick={() => go('/app/bookings')}>
          <LogoMark size={20} />
          <span>Creators.app</span>
        </button>

        <div className="sidebar-label">YOUR WEBSITE</div>
        <button type="button" className="website-switcher" onClick={() => go('/app/bookings')}>
          <span className="site-avatar">AK</span>
          <span className="website-url">creators.app/aanya</span>
          <ChevronRight size={15} strokeWidth={1.8} className="muted-icon" />
        </button>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_GROUPS.map((group) => (
            <div className="nav-group" key={group.title}>
              <div className="sidebar-label nav-group-title">{group.title}</div>
              {group.items.map((item) => {
                const Icon = item.icon
                const active = item.match
                  ? item.match.some((m) => location.pathname.startsWith(m))
                  : location.pathname === item.to
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`nav-item ${active ? 'nav-item--active' : ''}`}
                    onClick={() => go(item.to)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon size={16} strokeWidth={1.75} className="nav-item-icon" />
                    <span className="nav-item-label">{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <button type="button" className="profile-switcher" onClick={() => go('/app/home')}>
          <Avatar initials="KD" size={30} name="Karina Dang" tone="dark" />
          <span className="profile-switcher-text">
            <span className="profile-switcher-name">Karina Dang</span>
            <span className="profile-switcher-email">karinadang.design@gmail.com</span>
          </span>
          <ChevronsUpDown size={14} strokeWidth={1.8} className="muted-icon" />
        </button>
      </aside>
      <main className={`app-main ${mainClassName}`}>{children}</main>
    </div>
  )
}
