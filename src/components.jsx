import { useEffect, useRef, useState } from 'react'
import { events, schools, winterSchoolSchedule } from './data.js'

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

const statusOf = (e, now) => {
  const s = new Date(e.start)
  const f = new Date(e.end + 'T23:59:59')
  if (now < s) return ['Upcoming', 0]
  if (now > f) return ['Completed', 100]
  return ['Ongoing', Math.round(((now - s) / (f - s)) * 100)]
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
              <th>Mexico Time (CST)</th>
              <th>Session</th>
              <th>Lead</th>
            </tr>
          </thead>
          <tbody>
            {visibleDays.map((dayBlock) =>
              dayBlock.rows.map((row, idx) => (
                <tr
                  key={`${dayBlock.day}-${idx}`}
                  className={[
                    'reveal',
                    idx === 0 ? 'day-start' : '',
                    row.isBreak ? 'break-row' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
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
                  <td className={!row.lead ? 'lead-muted' : ''}>{row.lead || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------- Events list (status computed from today's date) ---------- */
export function EventsList({ limit, filterable }) {
  const [tab, setTab] = useState('All')
  const now = new Date()
  const order = { Ongoing: 0, Upcoming: 1, Completed: 2 }
  let list = events
    .map((e) => ({ ...e, st: statusOf(e, now) }))
    .sort((a, b) => order[a.st[0]] - order[b.st[0]] || new Date(a.start) - new Date(b.start))

  if (tab !== 'All') list = list.filter((e) => e.st[0] === tab)
  if (limit) list = list.slice(0, limit)

  return (
    <>
      {filterable && (
        <div className="tabs reveal">
          {['All', 'Ongoing', 'Upcoming', 'Completed'].map((t) => (
            <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="lecture-grid">
        {list.map((e) => (
          <article className="event-card reveal" key={e.title}>
            <span className={'event-badge ' + e.st[0].toLowerCase()}>{e.st[0]}</span>
            <p className="eyebrow" style={{ marginBottom: '0.4rem' }}>{e.label}</p>
            <h3 style={{ fontWeight: 400, fontSize: '1.3rem', marginBottom: '0.5rem' }}>{e.title}</h3>
            <p className="text-secondary" style={{ marginBottom: 0 }}>{e.text}</p>
          </article>
        ))}
        {!list.length && <p className="text-secondary">No events in this category.</p>}
      </div>
    </>
  )
}

/* ---------- Winter School Application / Registration Modal ---------- */
export function JoinModal({ open, onClose }) {
  const [done, setDone] = useState(false)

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
    if (!open) setTimeout(() => setDone(false), 300)
  }, [open])

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const body = Object.entries(f)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
    window.location.href = `mailto:ief@ku.edu.np?subject=${encodeURIComponent(
      'International Winter School 2027 — Participant Registration'
    )}&body=${encodeURIComponent(body)}`
    setDone(true)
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
        {done ? (
          <div className="done-box">
            <div className="tick">✓</div>
            <h2>Registration prepared</h2>
            <p className="text-secondary">
              Please send the email that opened in your mail client to submit your Winter School 2027 registration to{' '}
              <strong>ief@ku.edu.np</strong>.
            </p>
            <button className="btn btn-teal" style={{ marginTop: '1rem' }} onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="form-grid" onSubmit={submit}>
            <p className="eyebrow" style={{ marginBottom: 0 }}>11–15 January 2027 · Online</p>
            <h2>Register for the Winter School</h2>
            <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>
              Open to undergraduate, graduate, and postgraduate students across all seven schools of Kathmandu University
              and partner institutions.
            </p>
            <input name="name" placeholder="Full name" required autoFocus />
            <input name="email" type="email" placeholder="Email address" required />
            <input name="phone" placeholder="Phone number (optional)" />
            <select name="school" required defaultValue="">
              <option value="" disabled>
                Select your school / affiliation
              </option>
              {schools.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input name="program" placeholder="Programme and year of study" required />
            <textarea
              name="motivation"
              rows="3"
              placeholder="Interdisciplinary interest in the 2027 theme (Tackling Cancer Through Interdisciplinary Lenses)"
            />
            <button className="btn btn-teal btn-lg" type="submit">
              Submit Registration
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
