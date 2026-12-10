import { useEffect, useRef, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db, googleProvider } from './firebase.js'
import { registrationFormUrl, winterSchoolSchedule } from './data.js'

/* ---------- Institute logo (falls back to a monogram if the image file is missing) ---------- */
export function InstituteLogo({ inst }) {
  // Try public/<file> first, then public/logos/<file>; respects Vite's base path.
  const base = import.meta.env.BASE_URL || '/'
  const files = [inst.logo, `/logos${inst.logo}`].map((p) => base + p.replace(/^\//, ''))
  const [i, setI] = useState(0)
  if (i >= files.length) return <span className="partner-monogram">{inst.short}</span>
  return (
    <img
      className={'partner-logo contain' + (inst.zoom ? ' zoom' : '')}
      src={files[i]}
      alt={`${inst.short} logo`}
      onError={() => setI(i + 1)}
    />
  )
}

/* ---------- Rotating Word ---------- */
export function Rotator({ words }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])

  return (
    <span key={i} className="lens-rotator">
      {words[i]}
    </span>
  )
}

/* ---------- Animated Counter ---------- */
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t) => {
          const p = Math.min((t - t0) / 1100, 1)
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to])

  return (
    <span ref={ref} className="metric-num">
      {n}
      {suffix}
    </span>
  )
}

/* ---------- Reusable Schedule Table with Day Filter ---------- */
export function ScheduleTable() {
  const [selectedDay, setSelectedDay] = useState('ALL')
  const visibleDays =
    selectedDay === 'ALL'
      ? winterSchoolSchedule
      : winterSchoolSchedule.filter((d) => d.day === selectedDay)

  return (
    <div className="reveal">
      <div className="schedule-tabs" role="tablist" aria-label="Filter schedule by day">
        <button
          type="button"
          role="tab"
          aria-selected={selectedDay === 'ALL'}
          className={selectedDay === 'ALL' ? 'on' : ''}
          onClick={() => setSelectedDay('ALL')}
        >
          All 5 Days
        </button>
        {winterSchoolSchedule.map((d) => (
          <button
            key={d.day}
            type="button"
            role="tab"
            aria-selected={selectedDay === d.day}
            className={selectedDay === d.day ? 'on' : ''}
            onClick={() => setSelectedDay(d.day)}
          >
            {d.day} · {d.date.split(',')[1]?.trim().replace(' 2027', '')}
          </button>
        ))}
      </div>

      <div className="schedule-table-wrap" key={selectedDay}>
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>NPT (UTC+05:45)</th>
              <th>Mexico Time (CST, previous day)</th>
              <th>Session</th>
              <th>Lead</th>
            </tr>
          </thead>
          <tbody>
            {visibleDays.map((dayBlock) =>
              dayBlock.rows.map((row, idx) => (
                <tr
                  key={`${dayBlock.day}-${idx}`}
                  className={[idx === 0 ? 'day-start' : '', row.isBreak ? 'break-row' : '', row.isEvent ? 'event-row' : ''].filter(Boolean).join(' ')}
                >
                  {idx === 0 && (
                    <td className="day-cell" rowSpan={dayBlock.rows.length}>
                      <span className="day-tag">{dayBlock.day}</span>
                      <span className="day-date">{dayBlock.date}</span>
                    </td>
                  )}
                  <td className="time-cell">{row.npt}</td>
                  <td className="time-cell">{row.cst}</td>
                  <td>{row.session}</td>
                  <td className={!row.lead ? 'lead-muted' : ''}>{row.lead || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------- Login-Gated Winter School Registration Modal (Google Sign-In -> Firestore -> Form Link) ---------- */
export function JoinModal({ open, onClose }) {
  const [user, setUser] = useState(null)
  const [authError, setAuthError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u))
    return () => unsub()
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', esc)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) {
      setTimeout(() => setAuthError(''), 300)
    }
  }, [open])

  if (!open) return null

  const handleGoogleSignIn = async () => {
    setAuthError('')
    setBusy(true)
    try {
      const cred = await signInWithPopup(auth, googleProvider)
      await setDoc(
        doc(db, 'registrations', cred.user.uid),
        {
          uid: cred.user.uid,
          name: cred.user.displayName || '',
          email: cred.user.email || '',
          signedInAt: serverTimestamp(),
        },
        { merge: true }
      )
    } catch (err) {
      setAuthError(err.message.replace('Firebase: ', ''))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Register for International Winter School 2027"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {!user ? (
          <div>
            <p className="eyebrow" style={{ marginBottom: '0.4rem' }}>Step 1 of 2 · Google Sign-In</p>
            <h2>Sign in to Register</h2>
            <p className="text-secondary" style={{ marginBottom: '1.25rem' }}>
              Sign in with your Google account to unlock the International Winter School 2027 application form.
            </p>

            {authError && <p className="auth-error">{authError}</p>}

            <button
              type="button"
              className="btn btn-teal btn-lg"
              style={{ width: '100%' }}
              onClick={handleGoogleSignIn}
              disabled={busy}
            >
              {busy ? 'Signing in...' : 'Continue with Google'}
            </button>
          </div>
        ) : (
          <div className="done-box">
            <div className="auth-user-bar">
              <span>
                Signed in as <strong>{user.displayName || user.email}</strong>
              </span>
              <button
                type="button"
                className="editorial-link"
                style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                onClick={() => signOut(auth)}
              >
                Sign out
              </button>
            </div>
            <div className="tick">✓</div>
            <p className="eyebrow" style={{ justifyContent: 'center', marginBottom: '0.4rem' }}>
              Step 2 of 2 · Application Form
            </p>
            <h2>You&apos;re Signed In</h2>
            <p className="text-secondary" style={{ marginBottom: '1.25rem' }}>
              Your account has been verified. Click below to open the Winter School 2027 application form.
            </p>
            <a
              className="btn btn-teal btn-lg"
              href={registrationFormUrl}
              target="_blank"
              rel="noreferrer"
              style={{ width: '100%' }}
            >
              Open Application Form
            </a>
          </div>
        )}
      </div>
    </div>
  )
}