import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Counter, InstituteLogo, Rotator, ScheduleTable } from './components.jsx'
import { institutes, instructors, programme, programmeInfo } from './data.js'
import logo from './assets/logo.png'
import balPhoto from './assets/bal_chandra.jpeg'

const Subpage = ({ eyebrow, title, lead, bg = 'paper', children }) => (
  <>
    <section className="subpage-header">
      <div className="hero-orb-wrap" aria-hidden="true">
        <span className="hero-orb hero-orb-1" />
        <span className="hero-orb hero-orb-2" />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="section-title" style={{ marginBottom: lead ? '0.9rem' : 0 }}>
            {title}
          </h1>
          {lead && <p className="lead-copy" style={{ maxWidth: '720px', marginBottom: 0 }}>{lead}</p>}
        </div>
      </div>
    </section>
    <section className={`subpage-body ${bg === 'white' ? 'bg-white' : 'bg-paper'}`}>
      <div className="container">{children}</div>
    </section>
  </>
)

const partners = [
  [
    'IPN – LSDTC, Mexico',
    'Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC), Instituto Politécnico Nacional (IPN), Mexico. Delivers core technical sessions across all five days of the Winter School and connects participants to international cancer research.',
  ],
  [
    'UNESCO Chair in Teacher Education',
    'Based in the School of Education, Kathmandu University. Supports interdisciplinary curriculum design and connects the Winter School to an international academic network.',
  ],
]

const postSchoolActivities = [
  {
    period: 'Feb-May 2027',
    title: 'Four Months of Guided Research',
    text: 'Interdisciplinary teams carry out guided research across themes such as the social aspects of cancer, health finance, technical advancement in cancer research, and legal and ethical dimensions, connecting all seven schools of Kathmandu University.',
  },
  {
    period: 'Jun-Jul 2027',
    title: 'Compendium & Video Documentary',
    text: 'Research outcomes are published as a research compendium and a video documentary for the university community and the public.',
  },
  {
    period: 'Aug 2027',
    title: 'National Policy Dialogue',
    text: 'The compendium and documentary are released at a National Policy Dialogue, where findings are presented to the National Planning Commission, Members of Parliament, and Ministers.',
  },
]

const projects = [
  [
    'Interdisciplinary Cancer Research Initiative',
    'Winter school, team research, a compendium, a documentary and a National Policy Dialogue. All funds raised are donated to support cancer patients.',
  ],
  ['Community Project Two', 'Details to be announced following the 2027 Winter School cohort.'],
]

const marqueeItems = [
  'International Winter School 2027',
  '11–15 January 2027 · Hybrid',
  'IEF KU × IPN-LSDTC',
  'Engineering · Law · Management · Science · Arts · Education · Medical Sciences',
  '07:00–10:00 NPT · 19:15–22:15 CST (previous day)',
]

const articles = [
  ['Compendium Call: Tackling Cancer Through Interdisciplinary Lenses', 'IEF Editorial Board', 'Student research outcomes from the 2027 Winter School teams will be compiled into an open compendium.'],
  ['Student Journal Submissions', 'Kathmandu University Students', 'Peer-reviewed interdisciplinary manuscripts welcoming perspectives across science, engineering, law, management, arts, education, and medicine.'],
]

export const Home = ({ onJoin }) => (
  <>
    {/* 1. Hero Section */}
    <section id="home" className="hero-section">
      <div className="hero-orb-wrap" aria-hidden="true">
        <span className="hero-orb hero-orb-1" />
        <span className="hero-orb hero-orb-2" />
      </div>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Winter School, January 11 – 15, 2027</p>
            <h1 className="hero-title">
              Tackling Cancer <br />
              <em>Through</em>{' '}
              <Rotator
                words={[
                  'Interdisciplinary',
                  'Engineering',
                  'Economic',
                  'Scientific',
                  'Medical',
                  'Legal & Environmental',
                  'Social',
                ]}
              />{' '}
              Lenses
            </h1>
            <p className="hero-meta">
              <strong>Dates:</strong> Monday, 11 January – Friday, 15 January 2027 · <strong>Mode:</strong> Hybrid (Platform TBD)
              <br />
              <strong>Daily Window:</strong> 07:00 – 10:00 NPT (UTC+05:45) · 19:15 – 22:15 CST (UTC−06:00, previous day)
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-teal btn-lg" onClick={onJoin}>
                Register Now
              </button>
              <a className="btn btn-outline-teal btn-lg" href="#schedule">
                Program Schedule
              </a>
            </div>
          </div>

          <div className="hero-panels-stack">
            <aside className="organizer-panel">
              <p className="eyebrow">Organised in Collaboration By</p>
              <div className="partner-stack">
                <Link className="partner-button" to="/about">
                  <img className="partner-logo" src={logo} alt="IEF logo" />
                  <span>
                    Interdisciplinary Exchange Forum (IEF)
                    <small>Kathmandu University · Organiser</small>
                  </span>
                </Link>
                <a className="partner-button" href={institutes.ipn.url} target="_blank" rel="noreferrer">
                  <InstituteLogo inst={institutes.ipn} />
                  <span>
                    {institutes.ipn.name}
                    <small>{institutes.ipn.sub}</small>
                  </span>
                </a>
              </div>
            </aside>

            <aside className="organizer-panel">
              <p className="eyebrow">Academic Partner</p>
              <div className="partner-stack">
                <a className="partner-button" href={institutes.ewb.url} target="_blank" rel="noreferrer">
                  <InstituteLogo inst={institutes.ewb} />
                  <span>
                    {institutes.ewb.name}
                    <small>{institutes.ewb.sub}</small>
                  </span>
                </a>
                <a className="partner-button" href={institutes.unesco.url} target="_blank" rel="noreferrer">
                  <InstituteLogo inst={institutes.unesco} />
                  <span>
                    {institutes.unesco.name}
                    <small>{institutes.unesco.sub}</small>
                  </span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>

    {/* Continuous Interdisciplinary Marquee */}
    <div className="marquee-bar" aria-hidden="true">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <span className="marquee-item" key={idx}>
            {item}
          </span>
        ))}
      </div>
    </div>

    {/* Metrics Strip */}
    <section className="metrics-strip">
      <div className="container">
        <div className="metrics-grid">
          <div className="metric-item reveal">
            <Counter to={5} />
            <span className="metric-label">Consecutive Days</span>
          </div>
          <div className="metric-item reveal">
            <Counter to={15} suffix="+" />
            <span className="metric-label">Live Session Hours</span>
          </div>
        </div>
      </div>
    </section>

    {/* 2. About & Co-Organizers Section */}
    <section id="about" className="section bg-white">
      <div className="container">
        <div className="about-grid">
          <div className="reveal-left">
            <p className="eyebrow">About the School</p>
            <h2 className="section-title">International Winter School 2027</h2>
          </div>

          <div className="about-copy">
            <p className="lead-copy reveal">
              The International Winter School 2027 brings together undergraduate, graduate, and postgraduate students
              across all cross border institutions with international researchers to address cancer through
              scientific, technological, engineering, economic, legal, ethical, and social lenses.
            </p>
            <p className="text-secondary reveal">
              The five-day hybrid school launches a broader 2027 research track, continuing into four months of guided
              team research, a published research compendium, a video documentary, and a National Policy Dialogue.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 3. Program Schedule Section (from PDF) */}
    <section id="schedule" className="section bg-paper">
      <div className="container">
        <div className="reveal">
          <h2 className="section-title">Tentative Schedule</h2>
        </div>
        <ScheduleTable />
        <p className="schedule-more reveal">
          <Link className="btn btn-teal" to="/programme">View full session details →</Link>
        </p>
      </div>
    </section>

    {/* 4. Academic Lineup */}
    <section id="people" className="section bg-white">
      <div className="container">
        <div className="people-intro reveal">
          <h2 className="section-title">Academic Lineup</h2>
        </div>

        <div className="people-grid-flex">
          {[{ surname: 'Luitel', name: 'Prof. Dr. Bal Chandra Luitel', photo: balPhoto, pos: '50% 25%' }, ...Object.values(instructors)]
            .sort((a, b) => a.name.replace(/^(Prof\. |Dr\. )+/, '').localeCompare(b.name.replace(/^(Prof\. |Dr\. )+/, ''), 'en'))
            .map((p) => {
              const card = (
                <>
                  <div className="person-avatar">
                    {p.photo ? (
                      <img src={p.photo} alt={p.name} style={{ objectPosition: p.pos }} />
                    ) : (
                      <span>{p.name.replace('Prof. ', '').replace('Dr. ', '').split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
                    )}
                  </div>
                  <h4>{p.name}</h4>
                  {p.day && <p className="person-meta">Day {p.day} · {programme[p.day - 1].date.split(', ')[1].replace(' 2027', '')}</p>}
                </>
              )
              return p.day ? (
                <Link key={p.name} to={`/programme#day-${p.day}`} className="person-card person-link reveal-scale">{card}</Link>
              ) : (
                <article key={p.name} className="person-card reveal-scale">{card}</article>
              )
            })}
        </div>
      </div>
    </section>

    {/* 5. Post School Activities */}
    <section id="post-school" className="section post-school">
      <div className="container">
        <div className="section-header-block reveal">
          <p className="eyebrow">2027 Continuation</p>
          <h2 className="section-title">Post School Activities</h2>
        </div>

        <ol className="post-timeline">
          {postSchoolActivities.map((item, idx) => (
            <li className="post-step reveal-scale" key={item.title}>
              <span className="post-step-num">0{idx + 1}</span>
              <p className="post-step-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="post-step-text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* 6. Registration CTA Banner */}
    <section id="registration" className="section registration-section">
      <div className="container">
        <div className="registration-box reveal-scale">
          <p className="eyebrow">Registration Information</p>
          <h2 className="section-title">Join the winter school.</h2>
          <p className="lead-copy">
            Applications are open to undergraduate, graduate, and postgraduate students across all international
            institutions.
          </p>
          <div className="registration-actions">
            <button type="button" className="btn btn-teal btn-lg" onClick={onJoin}>
              Register for Winter School
            </button>
            <a className="btn btn-outline-teal btn-lg" href="mailto:ief@ku.edu.np?subject=Winter%20School%202027%20Inquiry">
              Email Organising Team
            </a>
          </div>
          <p className="impact-note">
            All funds raised through IEF’s cancer research initiative will be donated to support cancer patients.
          </p>
        </div>
      </div>
    </section>
  </>
)

export const About = () => (
  <Subpage
    eyebrow="Interdisciplinary Exchange Forum"
    title="About the Forum & Winter School"
    lead="Established 17 November 2026 at Kathmandu University to expand interdisciplinary exchange across all seven schools."
    bg="white"
  >
    <div className="about-grid" style={{ marginBottom: '3.5rem' }}>
      <div className="reveal-left">
        <img
          src={logo}
          alt="IEF logo"
          style={{ width: '160px', height: '160px', borderRadius: '50%', border: '4px solid #edf2ee', marginBottom: '1rem' }}
        />
        <p className="person-role">Kathmandu University</p>
      </div>
      <div className="reveal-right">
        <p className="lead-copy reveal">
          Contemporary global issues are complex and extend across disciplines. IEF bridges academic silos by uniting
          undergraduate, graduate, and postgraduate students from Engineering, Law, Management, Science, Arts, Education,
          and Medical Sciences.
        </p>
        <p className="text-secondary reveal">
          Our flagship 2027 programme, the International Winter School on Tackling Cancer Through Interdisciplinary
          Lenses, pairs this student network with international cancer researchers and policy stakeholders.
        </p>
      </div>
    </div>

    <h3 className="people-label reveal">Collaborating Partners</h3>
    <div className="institution-grid" style={{ marginBottom: '3.5rem' }}>
      {partners.map(([name, desc], idx) => (
        <div className={`institution-card ${idx === 0 ? 'sage reveal-left' : 'sand reveal-right'}`} key={name}>
          <p className="eyebrow">Partner Institution</p>
          <h3>{name}</h3>
          <p style={{ marginBottom: 0 }}>{desc}</p>
        </div>
      ))}
    </div>
  </Subpage>
)

export const Journal = () => (
  <Subpage
    eyebrow="Publications"
    title="Student Journal & Compendium"
    lead="Peer-reviewed interdisciplinary work and Winter School 2027 research outcomes by Kathmandu University students."
    bg="white"
  >
    <div className="lecture-grid" style={{ marginBottom: '2rem' }}>
      {articles.map(([title, author, desc]) => (
        <article className="lecture-card reveal-scale" key={title}>
          <p className="eyebrow">{author}</p>
          <h3>{title}</h3>
          <p className="text-secondary" style={{ marginBottom: 0 }}>{desc}</p>
        </article>
      ))}
    </div>
    <a className="btn btn-teal reveal" href="mailto:ief@ku.edu.np?subject=Journal%20Submission">
      Submit a Manuscript
    </a>
  </Subpage>
)

export const Projects = () => (
  <Subpage
    eyebrow="Social Impact"
    title="Community Projects"
    lead="Translating interdisciplinary academic inquiry into tangible community and patient support."
  >
    <div className="lecture-grid">
      {projects.map(([title, desc]) => (
        <article className="event-card reveal-scale" key={title}>
          <p className="eyebrow">IEF Initiative</p>
          <h3 style={{ fontWeight: 400, fontSize: '1.35rem', marginBottom: '0.6rem' }}>{title}</h3>
          <p className="text-secondary" style={{ marginBottom: 0 }}>{desc}</p>
        </article>
      ))}
    </div>
  </Subpage>
)

export const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const subject = encodeURIComponent(`IEF Winter School 2027 Inquiry from ${f.name}`)
    const body = encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\n\nMessage:\n${f.message}`)
    window.location.href = `mailto:ief@ku.edu.np?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <Subpage
      eyebrow="Get in Touch"
      title="Contact the Organising Team"
      lead="Kathmandu University, Dhulikhel, Kavrepalanchok, Nepal · ief@ku.edu.np"
    >
      <div className="form-card reveal-scale">
        {sent ? (
          <div className="done-box">
            <div className="tick">✓</div>
            <h2>Email Draft Prepared</h2>
            <p className="text-secondary">
              Your mail client should open with a pre-filled message to <strong>ief@ku.edu.np</strong>. If it did not
              open automatically, please email{' '}
              <a className="editorial-link" href="mailto:ief@ku.edu.np">
                ief@ku.edu.np
              </a>{' '}
              directly.
            </p>
            <button className="btn btn-outline-teal" style={{ marginTop: '1rem' }} onClick={() => setSent(false)}>
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input className="reveal" name="name" placeholder="Full Name" required />
              <input className="reveal" name="email" type="email" placeholder="Email Address" required />
              <textarea
                className="reveal"
                name="message"
                rows="5"
                placeholder="Your inquiry regarding International Winter School 2027 or IEF"
                required
              />
              <div className="reveal">
                <button className="btn btn-teal btn-lg" type="submit">
                  Send Message
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </Subpage>
  )
}


/* ---------- Detailed Programme page ---------- */
function BulletList({ items }) {
  return (
    <ul className="prog-list">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function SessionCard({ s }) {
  return (
    <article className="prog-session reveal">
      <div className="prog-session-head">
        <span className="prog-kind">{s.label} · {s.kind}</span>
        <h4>{s.title}</h4>
        <div className="prog-times">
          <span><b>Nepal</b> {s.nepal}</span>
          <span><b>Mexico (previous day)</b> {s.mexico}</span>
          <span><b>{s.minutes}</b> min</span>
        </div>
      </div>
      <div className="prog-block">
        <h5>Objective</h5>
        <p>{s.objective}</p>
      </div>
      <div className="prog-block">
        <h5>{s.contentTitle}</h5>
        <BulletList items={s.content} />
      </div>
      {s.references && (
        <div className="prog-block">
          <h5>Regulatory references</h5>
          <BulletList items={s.references} />
        </div>
      )}
      {s.practical && (
        <div className="prog-block prog-practical">
          <h5>{s.practical.title}</h5>
          <p className="prog-note">{s.practical.note}</p>
          <p><b>Objective:</b> {s.practical.objective}</p>
          <BulletList items={s.practical.activities} />
        </div>
      )}
      {s.approach && (
        <div className="prog-block">
          <h5>Methodological approach</h5>
          <p>{s.approach}</p>
        </div>
      )}
      {s.outcome && (
        <div className="prog-block">
          <h5>Expected outcome</h5>
          <p>{s.outcome}</p>
        </div>
      )}
      {s.breakdown && (
        <div className="prog-block">
          <h5>Session breakdown</h5>
          <table className="prog-breakdown">
            <thead>
              <tr><th>Activity</th><th>Minutes</th></tr>
            </thead>
            <tbody>
              {s.breakdown.map(([a, m]) => (
                <tr key={a}><td>{a}</td><td>{m}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  )
}

export function Programme() {
  return (
    <>
      <section className="section bg-paper prog-hero">
        <div className="container">
          <p className="eyebrow">11–15 January 2027 · Online</p>
          <h1 className="section-title">Detailed Academic Programme</h1>
          <p className="text-secondary prog-lede">
            Four lectures, four interactive workshops and one integrated session, each day led by a researcher from the
            LSDTC and supported by a teaching assistant. Times are shown in Nepal (NPT) and Mexico (CST, the previous day).
          </p>
          <nav className="prog-jump" aria-label="Jump to day">
            {programme.map((d) => (
              <a key={d.id} href={`#${d.id}`}>
                {d.day} · {d.date.split(', ')[1].replace(' 2027', '')}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {programme.map((d, n) => {
        const lead = instructors[d.lead]
        return (
          <section key={d.id} id={d.id} className={'section prog-day ' + (n % 2 ? 'bg-paper' : 'bg-white')}>
            <div className="container">
              <header className="prog-day-head reveal">
                <div className="person-avatar prog-avatar">
                  {lead.photo ? (
                    <img src={lead.photo} alt={lead.name} style={{ objectPosition: lead.pos }} />
                  ) : (
                    <span>{lead.name.replace('Dr. ', '').split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>
                  )}
                </div>
                <div>
                  <p className="eyebrow">{d.day} · {d.date}</p>
                  <h2 className="section-title">{d.theme}</h2>
                  <p className="prog-people">
                    <span><b>Lead instructor:</b> {lead.name}</span>
                    <span><b>Teaching assistant:</b> {d.assistant}</span>
                  </p>
                </div>
              </header>
              <div className="prog-sessions">
                {d.sessions.map((s) => (
                  <SessionCard key={s.label} s={s} />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="section bg-white">
        <div className="container">
          <div className="prog-info">
            {programmeInfo.map(([t, body]) => (
              <div key={t} className="reveal">
                <h5>{t}</h5>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <p className="prog-back reveal">
            <Link className="editorial-link" to="/#schedule">← Back to the full schedule</Link>
          </p>
        </div>
      </section>
    </>
  )
}
