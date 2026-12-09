import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Counter, Rotator, ScheduleTable } from './components.jsx'
import logo from './assets/logo.png'
import oscarPhoto from './assets/oscar_eduardo.jpeg'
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
                  'Legal & Ethical',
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
                <a className="partner-button" href="#about">
                  <span className="partner-monogram">IPN</span>
                  <span>
                    Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC)
                    <small>Instituto Politécnico Nacional, Mexico</small>
                  </span>
                </a>
              </div>
            </aside>

            <aside className="organizer-panel">
              <p className="eyebrow">Academic Partner</p>
              <div className="partner-stack">
                <a className="partner-button" href="#about">
                  <span className="partner-monogram">EWB</span>
                  <span>
                    Engineers Without Borders (EWB)
                    <small>Academic Partner</small>
                  </span>
                </a>
                <a className="partner-button" href="#about">
                  <span className="partner-monogram">KU</span>
                  <span>
                    UNESCO Chair in Teacher Education
                    <small>School of Education, Kathmandu University</small>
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
      </div>
    </section>

    {/* 4. Keynote Speakers & Course Instructors */}
    <section id="people" className="section bg-white">
      <div className="container">
        <div className="people-intro reveal">
          <p className="eyebrow">Academic Lineup</p>
          <h2 className="section-title">Keynote Speakers &amp; Course Instructors</h2>
        </div>

        <div className="people-grid-2">
          <article className="person-card reveal-scale">
            <div className="person-avatar">
              <img src={balPhoto} alt="Prof. Dr. Bal Chandra Luitel" style={{ objectPosition: '50% 25%' }} />
            </div>
            <h4>Prof. Dr. Bal Chandra Luitel</h4>
            <p className="person-role">Keynote Speaker &amp; Course Instructor</p>
          </article>
          <article className="person-card reveal-scale">
            <div className="person-avatar">
              <img src={oscarPhoto} alt="Prof. Dr. Oscar Eduardo Cigarroa Mayorga" style={{ objectPosition: '50% 30%' }} />
            </div>
            <h4>Prof. Dr. Oscar Eduardo Cigarroa Mayorga</h4>
            <p className="person-role">Keynote Speaker &amp; Course Instructor</p>
          </article>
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
