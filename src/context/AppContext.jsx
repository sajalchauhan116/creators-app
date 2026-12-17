import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { BRAND_REQUESTS, DEFAULT_REQUESTS, DEFAULT_UPCOMING } from '../data'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const [guard, setGuardState] = useState(null)
  const guardRef = useRef(null)

  const [profile, setProfile] = useState({
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    email: 'aanya@example.com',
    avatar: null,
    signedIn: false,
  })

  const [authDraft, setAuthDraft] = useState({
    email: '',
    mode: 'email', // email | phone
    isExisting: false,
    phone: '',
  })

  const [setupDone, setSetupDone] = useState(false)
  const [requests, setRequests] = useState(DEFAULT_REQUESTS)
  const [brandRequests, setBrandRequests] = useState(BRAND_REQUESTS)
  const [upcoming, setUpcoming] = useState(DEFAULT_UPCOMING)
  const [callState, setCallState] = useState('scheduled')

  const showToast = useCallback((payload) => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), ...payload })
    const duration = payload.duration ?? 4500
    toastTimer.current = setTimeout(() => {
      setToast(null)
    }, duration)
  }, [])

  const dismissToast = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast(null)
  }, [])

  const setGuard = useCallback((fn) => {
    guardRef.current = fn
    setGuardState(fn ? { active: true } : null)
  }, [])

  const requestLeave = useCallback((path, navigate) => {
    if (guardRef.current) {
      guardRef.current(path)
    } else if (navigate) {
      navigate(path)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  const value = useMemo(
    () => ({
      toast,
      showToast,
      dismissToast,
      guard,
      setGuard,
      requestLeave,
      profile,
      setProfile,
      authDraft,
      setAuthDraft,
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
    }),
    [
      toast,
      showToast,
      dismissToast,
      guard,
      setGuard,
      requestLeave,
      profile,
      authDraft,
      setupDone,
      requests,
      brandRequests,
      upcoming,
      callState,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
