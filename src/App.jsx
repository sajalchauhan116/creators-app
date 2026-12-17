import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { ToastHost } from './components/UI'
import SignIn from './pages/auth/SignIn'
import ContinueEmail from './pages/auth/ContinueEmail'
import Otp from './pages/auth/Otp'
import Profile from './pages/auth/Profile'
import Website from './pages/auth/Website'
import { ResetRequest, ResetSent } from './pages/auth/ResetPassword'
import Home from './pages/app/Home'
import Bookings from './pages/app/Bookings'
import Availability from './pages/app/Availability'
import Placeholder from './pages/app/Placeholder'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/login/email" element={<ContinueEmail />} />
        <Route path="/login/otp" element={<Otp />} />
        <Route path="/signup/profile" element={<Profile />} />
        <Route path="/signup/website" element={<Website />} />
        <Route path="/forgot-password" element={<ResetRequest />} />
        <Route path="/forgot-password/sent" element={<ResetSent />} />
        <Route path="/app" element={<Navigate to="/app/bookings" replace />} />
        <Route path="/app/home" element={<Home />} />
        <Route path="/app/bookings" element={<Bookings />} />
        <Route path="/app/availability" element={<Availability />} />
        <Route path="/app/:section" element={<Placeholder />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      <ToastHost />
    </AppProvider>
  )
}
