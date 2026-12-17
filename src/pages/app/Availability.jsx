import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Globe,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  AlertTriangle,
  ArrowUpRight,
  IndianRupee,
  Phone,
  Video,
  Wallet,
} from 'lucide-react'
import AppShell from '../../components/AppShell'
import { ModalShell, Spinner } from '../../components/UI'
import {
  CALENDAR_2026_OCT,
  DAY_NAMES,
  DEFAULT_AVAILABILITY,
  TIME_OPTIONS,
} from '../../data'
import { useApp } from '../../context/AppContext'

const RULE_OPTIONS = {
  breakBetween: ['15 min', '30 min', '45 min', '60 min'],
  notice: ['12 hours', '24 hours', '48 hours'],
  bookUpTo: ['14 days ahead', '30 days ahead', '60 days ahead'],
}

function cloneAvailability(a) {
  return {
    timezone: a.timezone,
    days: Object.fromEntries(DAY_NAMES.map((d) => [d, a.days[d].map((r) => ({ ...r }))])),
    unavailable: a.unavailable.map((u) => ({ ...u })),
    rules: { ...a.rules },
    prices: Object.fromEntries(Object.entries(a.prices).map(([k, v]) => [k, { ...v }])),
  }
}

function TimeSelect({ value, options, disabledValues = [], onChange, label }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const listRef = useRef(null)
  const selectedRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  useEffect(() => {
    if (open && listRef.current && selectedRef.current) {
      const list = listRef.current
      const item = selectedRef.current
      const target = item.offsetTop - list.clientHeight / 2 + item.offsetHeight / 2
      list.scrollTop = Math.max(0, target)
    }
  }, [open])

  return (
    <div className={`time-select ${open ? 'time-select--open' : ''}`} ref={wrapRef}>
      <button
        type="button"
        className="time-select__trigger"
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
      >
        {value}
        <ChevronDown size={12} strokeWidth={2} />
      </button>
      {open && (
        <div className="time-popover" role="listbox" onClick={(e) => e.stopPropagation()}>
          <div className="time-popover__scroll" ref={listRef}>
            {options.map((opt) => {
              const disabled = disabledValues.includes(opt) && opt !== value
              const selected = opt === value
              return (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  ref={selected ? selectedRef : undefined}
                  aria-selected={selected}
                  disabled={disabled}
                  className={`time-option ${selected ? 'time-option--selected' : ''} ${disabled ? 'time-option--disabled' : ''}`}
                  onClick={() => {
                    onChange(opt)
                    setOpen(false)
                  }}
                >
                  <span>{opt}</span>
                  {selected && <Check size={13} strokeWidth={2.4} />}
                </button>
              )
            })}
          </div>
          <div className="time-popover__foot">Times already in your hours are greyed out.</div>
        </div>
      )}
    </div>
  )
}

function rangesEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b)
}

function formatDayList(days) {
  const short = days.map((d) => d.slice(0, 3))
  if (short.length === 1) return short[0]
  if (short.length === 2) return `${short[0]} and ${short[1]}`
  return `${short.slice(0, -1).join(', ')} and ${short[short.length - 1]}`
}

function CopyPopover({ day, dayRanges, days, selectedDays, setSelectedDays, onClose, onCopy }) {
  const targets = DAY_NAMES.filter((d) => d !== day)
  const matching = targets.filter((d) => rangesEqual(days[d], dayRanges))
  const selected = [...selectedDays].filter((d) => targets.includes(d) && !matching.includes(d))
  const count = selected.length
  const buttonLabel = count === 1 ? `Copy to ${selected[0]}` : `Copy to ${count} days`

  return (
    <div className="copy-popover" onClick={(e) => e.stopPropagation()}>
      <div className="copy-popover__title">Copy {day}&apos;s hours to</div>
      <div className="copy-popover__summary">
        {dayRanges.map((r) => `${r.start} – ${r.end}`).join(', ')}
      </div>
      {matching.length > 0 && (
        <div className="copy-popover__info">
          {formatDayList(matching)} already have these hours — nothing to copy there.
        </div>
      )}
      <div className="copy-popover__list">
        {targets.map((d) => {
          const same = matching.includes(d)
          const checked = same || selectedDays.has(d)
          return (
            <label className={`copy-day ${same ? 'copy-day--same' : ''}`} key={d}>
              <input
                type="checkbox"
                checked={checked}
                disabled={same}
                onChange={() => {
                  if (same) return
                  setSelectedDays((prev) => {
                    const next = new Set(prev)
                    if (next.has(d)) next.delete(d)
                    else next.add(d)
                    return next
                  })
                }}
              />
              <span className="fake-checkbox fake-checkbox--sm">{checked && <Check size={10} strokeWidth={2.6} />}</span>
              <span className="copy-day__name">{d}</span>
              {same ? (
                <span className="copy-day__hint">Same hours</span>
              ) : (
                !checked && days[d].length === 0 && <span className="copy-day__hint">Turns it on</span>
              )}
            </label>
          )
        })}
      </div>
      <div className="copy-popover__note">Replaces the hours on the days you pick.</div>
      <div className="copy-popover__actions">
        <button type="button" className="btn btn--outline btn--xxs" onClick={onClose}>Cancel</button>
        <button
          type="button"
          className={`btn btn--dark btn--xxs ${count === 0 ? 'btn--soft-disabled' : ''}`}
          disabled={count === 0}
          onClick={() => onCopy(selected)}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  )
}

function AddUnavailableModal({ onClose, onAdd }) {
  const [start, setStart] = useState(20)
  const [end, setEnd] = useState(22)
  const [note, setNote] = useState('')

  const muted = (d) => d <= 11
  const existing = (d) => d >= 15 && d <= 18

  const handleDay = (d) => {
    if (muted(d) || existing(d)) return
    if (start != null && end != null) {
      setStart(d)
      setEnd(null)
    } else if (start == null) {
      setStart(d)
    } else if (d < start) {
      setStart(d)
    } else if (d === start) {
      setEnd(start)
    } else {
      setEnd(d)
    }
  }

  const rangeStart = start ?? 0
  const rangeEnd = end ?? start ?? 0
  const lo = Math.min(rangeStart, rangeEnd)
  const hi = Math.max(rangeStart, rangeEnd)
  const dayCount = start == null ? 0 : hi - lo + 1

  const fmt = (d) => {
    const dt = new Date(Date.UTC(2026, 9, d))
    return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })
  }

  const summary =
    start == null
      ? 'Pick a start and end date'
      : lo === hi
        ? `${fmt(lo)} · 1 day unavailable`
        : `${fmt(lo)} – ${fmt(hi)} · ${dayCount} days unavailable`

  const booked = [
    { name: 'Ananya Rao', detail: 'Wed, Oct 21 · 6:00 PM · Voice', day: 21 },
    { name: 'Mamaearth', detail: 'Thu, Oct 22 · 2:00 PM · Video', day: 22 },
  ].filter((b) => start != null && b.day >= lo && b.day <= hi)

  const inRange = (d) => start != null && d >= lo && d <= hi && !muted(d) && !existing(d)

  const submit = () => {
    if (start == null) return
    onAdd({
      id: `unavailable-${lo}-${hi}`,
      label: note.trim() || 'Unavailable',
      badgeTop: 'OCT',
      badgeRange: lo === hi ? String(lo) : `${lo}–${hi}`,
    })
  }

  return (
    <ModalShell onClose={onClose} labelledBy="unavailable-title">
      <div className="modal-head">
        <div>
          <h2 id="unavailable-title" className="modal-title">Add unavailable days</h2>
          <p className="modal-subtitle">Pick the days you&apos;re not available. No one can book you on these days.</p>
        </div>
        <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close">
          <X size={17} strokeWidth={1.8} />
        </button>
      </div>

      <div className="calendar-card">
        <div className="calendar-head">
          <button type="button" className="icon-button icon-button--sm" aria-label="Previous month"><ChevronLeft size={14} /></button>
          <span>October 2026</span>
          <button type="button" className="icon-button icon-button--sm" aria-label="Next month"><ChevronRight size={14} /></button>
        </div>
        <div className="calendar-weekdays">
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="calendar-grid">
          {CALENDAR_2026_OCT.flat().map((d, i) => {
            const outside = i < 3 || i > 33
            const isExisting = !outside && existing(d)
            const isSelected = !outside && inRange(d)
            const isStart = !outside && start != null && d === lo
            const isEnd = !outside && start != null && d === hi
            return (
              <button
                type="button"
                key={i}
                disabled={outside || muted(d) || isExisting}
                className={`cal-day ${outside ? 'cal-day--outside' : ''} ${muted(d) && !outside ? 'cal-day--muted' : ''} ${isExisting ? 'cal-day--existing' : ''} ${isSelected ? 'cal-day--selected' : ''} ${isStart ? 'cal-day--start' : ''} ${isEnd ? 'cal-day--end' : ''}`}
                onClick={() => handleDay(d)}
              >
                {d}
              </button>
            )
          })}
        </div>
        <div className="calendar-footnote">Oct 15–18 is already unavailable (Travelling)</div>
      </div>

      <div className="unavailable-summary">
        <CalendarDays size={13} strokeWidth={1.8} />
        {summary}
      </div>

      <div className="modal-field">
        <label className="field-label" htmlFor="unavailable-note">Note for yourself (optional)</label>
        <input
          id="unavailable-note"
          className="text-input text-input--sm"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Goa shoot"
        />
      </div>

      {booked.length > 0 && (
        <div className="warning-box">
          <div className="warning-box__title">
            <AlertTriangle size={13} strokeWidth={2} /> {booked.length} booked calls fall on these days
          </div>
          {booked.map((b) => (
            <div className="warning-box__row" key={b.name}>
              <strong>{b.name}</strong> {b.detail}
            </div>
          ))}
          <div className="warning-box__note">
            These calls stay booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get your booking link to pick another time.
          </div>
        </div>
      )}

      <div className="modal-actions">
        <button type="button" className="btn btn--outline" onClick={onClose}>Cancel</button>
        <button type="button" className="btn btn--dark" onClick={submit} disabled={start == null}>
          Add unavailable days
        </button>
      </div>
    </ModalShell>
  )
}

export default function Availability() {
  const navigate = useNavigate()
  const { showToast, setGuard, setSetupDone } = useApp()
  const [availability, setAvailability] = useState(() => cloneAvailability(DEFAULT_AVAILABILITY))
  const [savedAvail, setSavedAvail] = useState(() => cloneAvailability(DEFAULT_AVAILABILITY))
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [unsavedModal, setUnsavedModal] = useState(null)
  const [switchModal, setSwitchModal] = useState(null)
  const [activeTab, setActiveTab] = useState('availability')
  const [draft, setDraft] = useState(null) // { day, start, end }
  const [copyState, setCopyState] = useState(null) // { day, selectedDays:Set }
  const [unavailableModal, setUnavailableModal] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const saveTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!dirty) {
      setGuard(null)
      return undefined
    }
    setGuard((path) => setUnsavedModal({ path }))
    return () => setGuard(null)
  }, [dirty, setGuard])

  useEffect(() => {
    if (!copyState?.open) return undefined
    const onDoc = (e) => {
      if (e.target.closest?.('.copy-popover') || e.target.closest?.('.copy-button')) return
      setCopyState(null)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [copyState?.open])

  const markDirty = () => setDirty(true)

  const updateDays = (updater) => {
    setAvailability((a) => ({ ...a, days: typeof updater === 'function' ? updater(a.days) : updater }))
    markDirty()
  }

  const toggleDay = (day) => {
    const current = availability.days[day]
    updateDays((days) => ({
      ...days,
      [day]: current.length > 0 ? [] : [{ start: '10:00 AM', end: '1:00 PM' }],
    }))
    if (draft?.day === day) setDraft(null)
  }

  const startAddHours = (day) => {
    const existing = availability.days[day]
    const used = new Set(existing.flatMap((r) => [r.start, r.end]))
    let start = '7:00 PM'
    let end = '9:00 PM'
    setDraft({ day, start, end })
  }

  const commitDraft = () => {
    if (!draft) return
    updateDays((days) => ({
      ...days,
      [draft.day]: [...days[draft.day], { start: draft.start, end: draft.end }].sort((a, b) => TIME_OPTIONS.indexOf(a.start) - TIME_OPTIONS.indexOf(b.start)),
    }))
    setDraft(null)
    setCopyState(null)
  }

  const disabledTimesFor = (day) => {
    const ranges = availability.days[day]
    const used = new Set()
    ranges.forEach((r) => {
      used.add(r.start)
      used.add(r.end)
    })
    return Array.from(used)
  }

  const removeRange = (day, idx) => {
    updateDays((days) => ({ ...days, [day]: days[day].filter((_, i) => i !== idx) }))
  }

  const openCopy = (day) => {
    const sourceRanges = availability.days[day]
    if (!sourceRanges.length) return
    const matching = DAY_NAMES.filter((d) => d !== day && rangesEqual(availability.days[d], sourceRanges))
    const preferred = ['Tuesday', 'Wednesday', 'Thursday', 'Friday'].filter((d) => d !== day && !matching.includes(d))
    const defaultSelected = new Set(matching.length ? [] : preferred)
    setCopyState({ day, selectedDays: defaultSelected, open: true })
    setDraft(null)
  }

  const copyHoursTo = (sourceDay, selected) => {
    if (!copyState) return
    const sourceRanges = availability.days[sourceDay]
    const targets = selected || [...copyState.selectedDays]
    if (!targets.length) return
    updateDays((days) => {
      const next = { ...days }
      targets.forEach((d) => {
        next[d] = sourceRanges.map((r) => ({ ...r }))
      })
      return next
    })
    showToast({ message: `Copied ${sourceDay}'s hours to ${targets.length} day${targets.length === 1 ? '' : 's'}`, duration: 2400 })
    setCopyState(null)
  }

  const updateRule = (key, value) => {
    setAvailability((a) => ({ ...a, rules: { ...a.rules, [key]: value } }))
    markDirty()
  }

  const resetRules = () => {
    setAvailability((a) => ({ ...a, rules: { ...DEFAULT_AVAILABILITY.rules } }))
    markDirty()
  }

  const updatePrice = (key, value) => {
    const num = Math.max(0, Number(String(value).replace(/[^\d]/g, '')) || 0)
    setAvailability((a) => ({ ...a, prices: { ...a.prices, [key]: { ...a.prices[key], price: num } } }))
    markDirty()
  }

  const removeUnavailable = (id) => {
    setAvailability((a) => ({ ...a, unavailable: a.unavailable.filter((u) => u.id !== id) }))
    markDirty()
  }

  const addUnavailable = (item) => {
    setAvailability((a) => ({ ...a, unavailable: [item, ...a.unavailable.filter((u) => u.id !== item.id)] }))
    setUnavailableModal(false)
    markDirty()
    showToast({ message: `${item.label} marked unavailable (Oct ${item.badgeRange})`, duration: 2600 })
  }

  const saveAvailability = (message = 'Availability saved · Your booked calls stay as they are', afterSave) => {
    setSaving(true)
    return new Promise((resolve) => {
      saveTimer.current = setTimeout(() => {
        setSaving(false)
        setDirty(false)
        setSavedAvail(cloneAvailability(availability))
        setSetupDone(true)
        showToast({ message, duration: 3600 })
        afterSave?.()
        resolve()
      }, 850)
    })
  }

  const handleSave = () => {
    if (!dirty || saving) return
    saveAvailability()
  }

  const requestTab = (tab) => {
    if (tab === activeTab) return
    if (dirty) {
      setSwitchModal({ tab })
    } else {
      setActiveTab(tab)
    }
  }

  const discardAndSwitch = () => {
    const tab = switchModal?.tab
    setSwitchModal(null)
    setAvailability(cloneAvailability(savedAvail))
    setDirty(false)
    setDraft(null)
    setCopyState(null)
    if (tab) setActiveTab(tab)
  }

  const saveAndSwitch = () => {
    const tab = switchModal?.tab
    setSwitchModal(null)
    setSaving(true)
    saveTimer.current = setTimeout(() => {
      setSaving(false)
      setDirty(false)
      setSavedAvail(cloneAvailability(availability))
      setSetupDone(true)
      showToast({ message: 'Availability saved · Your booked calls stay as they are', duration: 3600 })
      if (tab) setActiveTab(tab)
    }, 600)
  }

  const attemptLeave = (path) => {
    if (dirty) setUnsavedModal({ path })
    else {
      setGuard(null)
      navigate(path)
    }
  }

  const closeUnsaved = () => setUnsavedModal(null)

  const discardAndLeave = () => {
    const path = unsavedModal?.path
    setUnsavedModal(null)
    setAvailability(cloneAvailability(savedAvail))
    setDirty(false)
    setGuard(null)
    if (path) navigate(path)
  }

  const saveAndLeave = () => {
    const path = unsavedModal?.path
    setUnsavedModal(null)
    setGuard(null)
    setSaving(true)
    saveTimer.current = setTimeout(() => {
      setSaving(false)
      setDirty(false)
      setSavedAvail(cloneAvailability(availability))
      setSetupDone(true)
      showToast({ message: 'Availability saved · Your booked calls stay as they are', duration: 3600 })
      if (path) navigate(path)
    }, 500)
  }

  const copyBookingLink = async () => {
    try {
      await navigator.clipboard.writeText('https://creator.link/aisha')
    } catch {
      /* ignore */
    }
    setLinkCopied(true)
    showToast({ message: 'Booking link copied', duration: 2000 })
    setTimeout(() => setLinkCopied(false), 1800)
  }

  const timezone = availability.timezone

  return (
    <AppShell mainClassName="app-main--relative">
      <button type="button" className="back-link" onClick={() => attemptLeave('/app/bookings')}>
        <ArrowLeft size={13} strokeWidth={1.9} /> Bookings
      </button>

      <header className="page-head page-head--availability">
        <div>
          <h1 className="page-title">Availability &amp; pricing</h1>
          <p className="page-subtitle">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="availability-controls">
          <button type="button" className="pill-select">
            <Globe size={13} strokeWidth={1.8} /> {timezone} <ChevronDown size={13} strokeWidth={1.9} />
          </button>
          <button
            type="button"
            className={`btn btn--md ${dirty || saving ? 'btn--dark' : 'btn--disabled'}`}
            disabled={!dirty || saving}
            onClick={handleSave}
          >
            {saving ? <><Spinner size={12} /> Saving…</> : 'Save availability'}
          </button>
        </div>
      </header>

      <div className="availability-tabs" role="tablist" aria-label="Availability and pricing">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'availability'}
          className={`avail-tab ${activeTab === 'availability' ? 'avail-tab--active' : ''}`}
          onClick={() => requestTab('availability')}
        >
          <CalendarDays size={13} strokeWidth={1.9} /> Availability
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pricing'}
          className={`avail-tab ${activeTab === 'pricing' ? 'avail-tab--active' : ''}`}
          onClick={() => requestTab('pricing')}
        >
          <IndianRupee size={13} strokeWidth={1.9} /> Pricing
        </button>
      </div>

      <div className="availability-grid">
        {activeTab === 'availability' ? (
        <section className="weekly-card">
          <h2 className="card-title">Weekly hours</h2>
          <p className="card-desc">
            Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
          </p>

          <div className="weekly-rows">
            {DAY_NAMES.map((day) => {
              const ranges = availability.days[day]
              const enabled = ranges.length > 0 || draft?.day === day
              const isDraftDay = draft?.day === day
              return (
                <div className={`week-row ${!enabled ? 'week-row--off' : ''}`} key={day}>
                  <div className="week-row__day">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={enabled}
                      aria-label={`${day} available`}
                      className={`day-check ${enabled ? 'day-check--on' : ''}`}
                      onClick={() => toggleDay(day)}
                    >
                      {enabled && <Check size={12} strokeWidth={2.8} />}
                    </button>
                    <span className="day-name">{day}</span>
                  </div>

                  <div className="week-row__ranges">
                    {enabled ? (
                      <>
                        {ranges.map((r, idx) => (
                          <span className="range-pill" key={`${r.start}-${r.end}-${idx}`}>
                            {r.start} – {r.end}
                            {ranges.length > 1 && (
                              <button type="button" className="range-remove" aria-label={`Remove ${r.start} to ${r.end}`} onClick={() => removeRange(day, idx)}>
                                <X size={9} strokeWidth={2.4} />
                              </button>
                            )}
                          </span>
                        ))}
                        {!isDraftDay && (
                          <button type="button" className="plus-button" aria-label={`Add hours to ${day}`} onClick={() => startAddHours(day)}>
                            <Plus size={13} strokeWidth={2} />
                          </button>
                        )}
                        {isDraftDay && (
                          <div className="draft-range">
                            <TimeSelect
                              value={draft.start}
                              options={TIME_OPTIONS}
                              disabledValues={disabledTimesFor(day)}
                              onChange={(v) => setDraft((d) => ({ ...d, start: v }))}
                              label={`${day} start time`}
                            />
                            <span className="dash">–</span>
                            <TimeSelect
                              value={draft.end}
                              options={TIME_OPTIONS}
                              disabledValues={disabledTimesFor(day)}
                              onChange={(v) => setDraft((d) => ({ ...d, end: v }))}
                              label={`${day} end time`}
                            />
                            <button type="button" className="draft-confirm" aria-label="Save added hours" onClick={commitDraft}>
                              <Check size={13} strokeWidth={2.6} />
                            </button>
                            <button type="button" className="draft-cancel" aria-label="Cancel added hours" onClick={() => setDraft(null)}>
                              <X size={13} strokeWidth={2.2} />
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="unavailable-text">Unavailable</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`copy-button ${ranges.length ? '' : 'copy-button--disabled'}`}
                    disabled={!ranges.length}
                    onClick={() => (copyState?.open && copyState.day === day ? setCopyState(null) : openCopy(day))}
                  >
                    Copy
                  </button>

                  {copyState?.open && copyState.day === day && (
                    <CopyPopover
                      day={day}
                      dayRanges={ranges}
                      days={availability.days}
                      selectedDays={copyState.selectedDays}
                      setSelectedDays={(updater) =>
                        setCopyState((cs) => ({ ...cs, selectedDays: typeof updater === 'function' ? updater(cs.selectedDays) : updater }))
                      }
                      onClose={() => setCopyState(null)}
                      onCopy={(selected) => copyHoursTo(day, selected)}
                    />
                  )}
                </div>
              )
            })}
          </div>

          <div className="note-callout">
            <ShieldCheck size={14} strokeWidth={1.8} />
            <span>
              Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
            </span>
          </div>
        </section>
        ) : (
        <section className="weekly-card pricing-card">
          <h2 className="card-title">Call prices</h2>
          <p className="card-desc">
            Choose what people pay to book a 1:1 call with you. You can change these anytime.
          </p>
          <div className="pricing-rows">
            {Object.entries(availability.prices).map(([key, item]) => (
              <div className="pricing-row" key={key}>
                <span className="pricing-row__icon">
                  {key.startsWith('voice') ? <Phone size={15} strokeWidth={1.8} /> : <Video size={15} strokeWidth={1.8} />}
                </span>
                <div className="pricing-row__info">
                  <div className="pricing-row__title">
                    {item.label} <span>· {item.duration}</span>
                  </div>
                  <div className="pricing-row__desc">{item.desc}</div>
                </div>
                <label className="price-input-wrap">
                  <IndianRupee size={12} strokeWidth={2.1} />
                  <input
                    className="price-input"
                    type="text"
                    inputMode="numeric"
                    value={item.price}
                    onChange={(e) => updatePrice(key, e.target.value)}
                    aria-label={`${item.label} ${item.duration} price`}
                  />
                </label>
              </div>
            ))}
          </div>
          <div className="note-callout">
            <ShieldCheck size={14} strokeWidth={1.8} />
            <span>
              Payment is held safely until you accept a request. If you decline, the fan is refunded automatically. Brand calls follow your AI agent&apos;s rules.
            </span>
          </div>
        </section>
        )}

        <aside className="availability-side">
          <div className="side-card">
            <h2 className="card-title card-title--sm">Unavailable days</h2>
            <p className="card-desc card-desc--sm">
              No one can book you on these days. If your AI agent is on, it still takes brand calls.
            </p>
            <div className="unavailable-list">
              {availability.unavailable.map((u) => (
                <div className="unavailable-item" key={u.id}>
                  <span className="date-badge">
                    <small>{u.badgeTop}</small>
                    <strong>{u.badgeRange}</strong>
                  </span>
                  <span className="unavailable-item__text">
                    <strong>{u.label}</strong>
                    <span>Unavailable all day</span>
                  </span>
                  <button type="button" className="icon-button icon-button--sm" aria-label={`Remove ${u.label}`} onClick={() => removeUnavailable(u.id)}>
                    <X size={13} strokeWidth={1.9} />
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn--outline btn--sm btn--full" onClick={() => setUnavailableModal(true)}>
              Add unavailable days
            </button>
          </div>

          <div className="side-card">
            <h2 className="card-title card-title--sm">Booking rules</h2>
            <p className="card-desc card-desc--sm">Recommended settings — most creators keep these.</p>
            {[
              { key: 'breakBetween', label: 'Break between calls' },
              { key: 'notice', label: 'Notice before a booking' },
              { key: 'bookUpTo', label: 'Book up to' },
            ].map((rule) => (
              <div className="rule-row" key={rule.key}>
                <span>{rule.label}</span>
                <span className="rule-select-wrap">
                  <select
                    className="rule-select"
                    value={availability.rules[rule.key]}
                    onChange={(e) => updateRule(rule.key, e.target.value)}
                    aria-label={rule.label}
                  >
                    {RULE_OPTIONS[rule.key].map((opt) => <option key={opt}>{opt}</option>)}
                  </select>
                  <ChevronDown size={12} strokeWidth={2} />
                </span>
              </div>
            ))}
            <button type="button" className="link-strong reset-link" onClick={resetRules}>
              Reset to recommended
            </button>
          </div>

          <div className="side-card side-card--barter">
            <h2 className="card-title card-title--sm">Barter collaborations</h2>
            <p className="card-desc card-desc--sm">
              Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.
            </p>
            <div className="barter-bullet">
              <span className="barter-dot" /> Available to you — under 10,000 Instagram followers
            </div>
            <p className="barter-note">
              AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.
            </p>
          </div>
        </aside>
      </div>

      <div className="booking-float">
        <span className="booking-float__icon"><Globe size={15} strokeWidth={1.8} /></span>
        <span className="booking-float__text">
          <small>Your booking page</small>
          <strong>creator.link/aisha</strong>
        </span>
        <button type="button" className="btn btn--outline btn--xxs" onClick={copyBookingLink}>
          {linkCopied ? 'Copied' : 'Copy'}
        </button>
        <button
          type="button"
          className="btn btn--dark btn--xxs"
          onClick={() => showToast({ message: 'Opening your public booking page…', tone: 'dark', duration: 2400 })}
        >
          <ArrowUpRight size={12} strokeWidth={2} /> Open
        </button>
      </div>

      {unavailableModal && (
        <AddUnavailableModal onClose={() => setUnavailableModal(false)} onAdd={addUnavailable} />
      )}

      {unsavedModal && (
        <ModalShell onClose={closeUnsaved} labelledBy="unsaved-title" width={470}>
          <h2 id="unsaved-title" className="modal-title unsaved-title">Save changes to availability?</h2>
          <p className="unsaved-desc">
            You changed your weekly hours. If you leave now, these changes won&apos;t be saved.
          </p>
          <div className="unsaved-actions">
            <button type="button" className="btn btn--outline btn--md" onClick={discardAndLeave}>Discard</button>
            <button type="button" className="btn btn--dark btn--md" onClick={saveAndLeave}>Save and leave</button>
          </div>
          <button type="button" className="unsaved-keep" onClick={closeUnsaved}>Keep editing</button>
        </ModalShell>
      )}

      {switchModal && (
        <ModalShell onClose={() => setSwitchModal(null)} labelledBy="switch-title" width={470}>
          <h2 id="switch-title" className="modal-title unsaved-title">Save changes to availability?</h2>
          <p className="unsaved-desc">
            You changed your weekly hours. Save them before you switch to {switchModal.tab === 'pricing' ? 'Pricing' : 'Availability'}, or they&apos;ll be lost.
          </p>
          <div className="unsaved-actions">
            <button type="button" className="btn btn--outline btn--md" onClick={discardAndSwitch}>Discard</button>
            <button type="button" className="btn btn--dark btn--md" onClick={saveAndSwitch}>Save availability</button>
          </div>
          <button type="button" className="unsaved-keep" onClick={() => setSwitchModal(null)}>
            Stay on {activeTab === 'availability' ? 'Availability' : 'Pricing'}
          </button>
        </ModalShell>
      )}
    </AppShell>
  )
}
