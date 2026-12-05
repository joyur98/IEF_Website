import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Counter, EventsList, Rotator, ScheduleTable } from './components.jsx'
import { initialsOf, programmeDetails, registrationFormUrl, scheduleNote } from './data.js'
import logo from './assets/logo.png'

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

const plan = [
  ['Nov–Dec 2026', 'Institutional MoUs and Course Development'],
  ['11–15 Jan 2027', 'International Winter School 2027 (Online)'],
  ['Feb–May 2027', 'Interdisciplinary Cancer Research by Seven or More Teams'],
  ['Jun–Jul 2027', 'Compendium Publication and Documentary Production'],
  ['Aug 2027', 'National Policy Dialogue and Release'],
]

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

const leadershipHighlights = [
  { name: 'Sudhanshu Raj Bhattarai', role: 'President · SoE', detail: 'IEF Executive Board' },
  { name: 'Samriddhi Mainali', role: 'Vice President · SoL', detail: 'IEF Executive Board' },
  { name: 'Aadim Sapkota', role: 'Secretary · SoE', detail: 'IEF Executive Board' },
  { name: 'Barsha Neupane', role: 'Joint Secretary · SoM', detail: 'IEF Executive Board' },
  { name: 'Swopnim Ghimire', role: 'Treasurer · SoS', detail: 'IEF Executive Board' },
  { name: '7 School Representatives', role: 'SoA · SoEd · SoE · SoL · SoM · SMS · SoS', detail: 'Cross-School Coordination' },
]

const facilitatorsAndLeads = [
  { name: 'LSDTC Faculty', role: 'Sessions 1 & 2 · IPN Mexico', detail: 'Daily Technical Sessions' },
  { name: 'Keynote Speakers', role: 'Opening Keynotes · TBD', detail: 'Days 1–5 · 19:00 / 18:45 NPT' },
  { name: 'Aakash Shah', role: 'Editor-in-Chief · SMS', detail: 'Editorial Board' },
  { name: 'Sahaj Wagle', role: 'Production Manager · SoE', detail: 'Media Production Team' },
]

const boards = [
  {
    title: 'Executive Board',
    roles: [
      ['President', [['Sudhanshu Raj Bhattarai', 'SoE']]],
      ['Vice President', [['Samriddhi Mainali', 'SoL']]],
      ['Secretary', [['Aadim Sapkota', 'SoE']]],
      ['Joint Secretary', [['Barsha Neupane', 'SoM']]],
      ['Treasurer', [['Swopnim Ghimire', 'SoS']]],
      [
        'School Representatives',
        [
          ['Uttam Ghosh', 'SoA'],
          ['Bibek Paudel', 'SoEd'],
          ['Nishan Gautam', 'SoE'],
          ['Pratyasha Thapa', 'SoL'],
          ['Melina Niraula', 'SoM'],
          ['Navnita Shah', 'SMS'],
          ['Prarthana Thapa', 'SoS'],
        ],
      ],
      [
        'Executive Members',
        [
          ['Bishwas Dhakal', 'SoEd'],
          ['Honey Raj Mahato', 'SMS'],
          ['Aagya Adhikari', 'SoS'],
        ],
      ],
    ],
  },
  {
    title: 'Editorial Board',
    roles: [
      ['Editor-in-Chief', [['Aakash Shah', 'SMS']]],
      ['Co-Editor-in-Chief', [['Pranav Bikram Singh Katwal', 'SoS']]],
      [
        'Copy Editors',
        [
          ['Kritika KC', 'SoL'],
          ['Tapasya Adhikari', 'SoL'],
          ['Sujal Budhathoki', 'SoM'],
          ['Swosti Dhakal', 'SoM'],
        ],
      ],
      ['Design Director', [['Pratistha Bhatta', 'SMS']]],
      [
        'Designers',
        [
          ['Himesh Bhandari', 'SoE'],
          ['Garima Bhusal', 'SoL'],
        ],
      ],
      ['Technical In-Charge', [['Ruyoj KC', 'SoE']]],
      ['Production Manager', [['Hrishita Chaudhary', 'SoE']]],
    ],
  },
  {
    title: 'Media Production Team',
    roles: [
      ['Production Manager', [['Sahaj Wagle', 'SoE']]],
      ['Videographer', [['Prabin Babu Basel', 'SoE']]],
      ['Video Editor', [['Aashish Bhandari', 'SoA']]],
      [
        'Script Writers',
        [
          ['Sawana Bhatta', 'SoEd'],
          ['Aastha Timilsena', 'SoL'],
          ['Brity Chaudhary', 'SoS'],
        ],
      ],
      ['Social Media Handler', [['Saurav Kharel', 'SoA']]],
    ],
  },
]

const projects = [
  [
    'Interdisciplinary Cancer Research Initiative',
    'Winter school, team research, a compendium, a documentary and a National Policy Dialogue. All funds raised are donated to support cancer patients.',
  ],
  ['Community Project Two', 'Details to be announced following the 2027 Winter School cohort.'],
]

const articles = [
  ['Compendium Call: Tackling Cancer Through Interdisciplinary Lenses', 'IEF Editorial Board', 'Student research outcomes from the 2027 Winter School teams will be compiled into an open compendium.'],
  ['Student Journal Submissions', 'Kathmandu University Students', 'Peer-reviewed interdisciplinary manuscripts welcoming perspectives across science, engineering, law, management, arts, education, and medicine.'],
]

export const Home = () => (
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
              <Rotator words={['Interdisciplinary', 'Scientific', 'Medical', 'Legal & Ethical', 'Social']} />{' '}
              Lenses
            </h1>
            <p className="hero-meta">
              <strong>Dates:</strong> Monday, 11 January – Friday, 15 January 2027 · <strong>Mode:</strong> Online (Platform TBD)
              <br />
              <strong>Daily Window:</strong> 18:45 – 21:45 NPT (UTC+05:45) · 07:00 – 10:00 CST (UTC−06:00)
            </p>
            <div className="hero-actions">
              <a className="btn btn-teal btn-lg" href={registrationFormUrl} target="_blank" rel="noreferrer">
                Register Now
              </a>
              <a className="btn btn-outline-teal btn-lg" href="#schedule">
                Program Schedule
              </a>
            </div>
          </div>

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
                  LSDTC, Instituto Politécnico Nacional
                  <small>Mexico · Diagnosis &amp; Treatment of Cancer</small>
                </span>
              </a>
              <Link className="partner-button" to="/schools">
                <span className="partner-monogram">KU</span>
                <span>
                  UNESCO Chair in Teacher Education
                  <small>School of Education, Kathmandu University</small>
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>

    {/* Continuous Interdisciplinary Marquee */}
    <div className="marquee-bar" aria-hidden="true">
      <div className="marquee-track">
        {[
          'International Winter School 2027',
          '11–15 January 2027 · Online',
          'Kathmandu University × IPN-LSDTC Mexico',
          'Engineering · Law · Management · Science · Arts · Education · Medical Sciences',
          '18:45–21:45 NPT · 07:00–10:00 CST',
          'International Winter School 2027',
          '11–15 January 2027 · Online',
          'Kathmandu University × IPN-LSDTC Mexico',
          'Engineering · Law · Management · Science · Arts · Education · Medical Sciences',
          '18:45–21:45 NPT · 07:00–10:00 CST',
        ].map((item, idx) => (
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
          <div className="metric-item reveal">
            <Counter to={7} />
            <span className="metric-label">KU Schools United</span>
          </div>
          <div className="metric-item reveal">
            <Counter to={2} />
            <span className="metric-label">Time Zones (NPT · CST)</span>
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
              across all seven schools of Kathmandu University with international researchers to address cancer through
              historical, scientific, technological, legal, ethical, social, and economic lenses.
            </p>
            <p className="text-secondary reveal">
              Organised by the Interdisciplinary Exchange Forum (IEF) in collaboration with the Laboratory of Systems for
              Diagnosis and Treatment of Cancer (LSDTC) at Instituto Politécnico Nacional, Mexico, the five-day online
              school launches a broader 2027 research track—continuing into three to four months of team research, a
              published compendium, a documentary, and a National Policy Dialogue.
            </p>

            <div className="institution-grid">
              <div className="institution-card sage reveal-left">
                <p className="eyebrow">Organised By</p>
                <h3>Interdisciplinary Exchange Forum (IEF)</h3>
                <p>
                  A cross-school academic forum at Kathmandu University uniting the Schools of Engineering, Law,
                  Management, Science, Arts, Education, and Medical Sciences.
                </p>
                <Link className="editorial-link" to="/schools">
                  Explore Schools &amp; Tracks →
                </Link>
              </div>

              <div className="institution-card sand reveal-right">
                <p className="eyebrow">In Collaboration With</p>
                <h3>IPN – LSDTC, Mexico</h3>
                <p>
                  The Laboratory of Systems for Diagnosis and Treatment of Cancer at Instituto Politécnico Nacional,
                  Mexico, leading daily technical sessions across all five days.
                </p>
                <a className="editorial-link" href="#programme">
                  View Programme Details →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 3. Programme Details / Lecture Structure Section */}
    <section id="programme" className="section bg-white section-compact-top">
      <div className="container">
        <div className="section-header-block reveal">
          <p className="eyebrow">Programme Details</p>
          <p className="lead-copy" style={{ maxWidth: '760px', marginBottom: 0 }}>
            Five consecutive days of synchronous online sessions bridging Nepal Standard Time and Mexico Central
            Standard Time.
          </p>
        </div>

        <div className="lecture-grid">
          <article className="lecture-card reveal-left">
            <p className="eyebrow">Programme Outline · Section 1</p>
            <h3>School Specifications &amp; Time Zones</h3>
            <p className="lecture-subtitle">18:45 – 21:45 NPT = 07:00 – 10:00 CST</p>
            <ul className="detail-list">
              {programmeDetails.map(([label, value]) => (
                <li className="reveal" key={label}>
                  <strong>{label}:</strong> {value}
                </li>
              ))}
            </ul>
          </article>

          <article className="lecture-card reveal-right">
            <p className="eyebrow">Curriculum &amp; Research Pathway</p>
            <h3>Daily Sessions &amp; 2027 Continuation</h3>
            <p className="lecture-subtitle">Winter School → Team Research → Policy Dialogue</p>
            <ul className="detail-list">
              <li className="reveal">
                <strong>Daily Structure:</strong> Each day features a Keynote Speech, short breaks, and two technical
                sessions led by researchers from LSDTC, IPN Mexico (with Welcome Remarks on Day 1 and Participants’
                Presentations &amp; Closing Ceremony on Day 5).
              </li>
              <li className="reveal">
                <strong>Team Research (Feb–May 2027):</strong> Following the Winter School, seven or more
                interdisciplinary student teams conduct cancer research applying the skills gained.
              </li>
              <li className="reveal">
                <strong>Compendium &amp; Documentary (Jun–Jul 2027):</strong> Outcomes are compiled into an academic
                compendium and documentary for the university and public.
              </li>
              <li className="reveal">
                <strong>National Policy Dialogue (Aug 2027):</strong> Findings are presented to the National Planning
                Commission, Members of Parliament, and Ministers.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    {/* 4. Program Schedule Section (from PDF) */}
    <section id="schedule" className="section bg-paper">
      <div className="container">
        <div className="reveal">
          <p className="eyebrow">Programme Outline · Section 2</p>
          <h2 className="section-title">Tentative Schedule</h2>
          <p className="schedule-disclaimer">{scheduleNote}</p>
        </div>
        <ScheduleTable />
      </div>
    </section>

    {/* 5. Organizers & Facilitators Section */}
    <section id="people" className="section bg-paper section-compact-top">
      <div className="container">
        <div className="people-intro reveal">
          <p className="eyebrow">Academic &amp; Organising Team</p>
          <h2 className="section-title">Organizers and Facilitators</h2>
          <p className="lead-copy" style={{ marginBottom: 0 }}>
            Coordinated by the IEF Executive Board across Kathmandu University’s seven schools alongside invited keynote
            speakers and researchers from IPN-LSDTC, Mexico.
          </p>
        </div>

        <h3 className="people-label reveal">Organising Leadership</h3>
        <div className="people-grid-3">
          {leadershipHighlights.map((person) => (
            <article className="person-card reveal-scale" key={person.name}>
              <div className="person-avatar">{initialsOf(person.name)}</div>
              <h4>{person.name}</h4>
              <p className="person-role">{person.role}</p>
              <p className="person-meta">{person.detail}</p>
            </article>
          ))}
        </div>

        <h3 className="people-label reveal">Speakers, Editorial &amp; Production Leads</h3>
        <div className="people-grid-4">
          {facilitatorsAndLeads.map((speaker) => (
            <article className="speaker-card reveal-scale" key={speaker.name}>
              <div className="speaker-avatar">{initialsOf(speaker.name)}</div>
              <h4>{speaker.name}</h4>
              <p className="person-role">{speaker.role}</p>
              <p className="person-meta" style={{ marginBottom: 0 }}>
                {speaker.detail}
              </p>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }} className="reveal">
          <Link className="btn btn-outline-teal" to="/members">
            View Full Boards &amp; Teams Roster
          </Link>
        </div>
      </div>
    </section>

    {/* 6. Registration CTA Banner */}
    <section id="registration" className="section registration-section">
      <div className="container">
        <div className="registration-box reveal-scale">
          <p className="eyebrow">Registration Information</p>
          <h2 className="section-title">Join the winter school.</h2>
          <p className="lead-copy">
            Applications are open to undergraduate, graduate, and postgraduate students across all seven schools of
            Kathmandu University as well as partner academic communities.
          </p>
          <div className="registration-actions">
            <a className="btn btn-teal btn-lg" href={registrationFormUrl} target="_blank" rel="noreferrer">
              Register for Winter School
            </a>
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
          Our flagship 2027 programme—the International Winter School on Tackling Cancer Through Interdisciplinary
          Lenses—pairs this seven-school student network with international cancer researchers and policy stakeholders.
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

    <h3 className="people-label reveal">2026–2027 Annual Roadmap</h3>
    <div className="schedule-table-wrap reveal">
      <table className="schedule-table">
        <thead>
          <tr>
            <th>Phase</th>
            <th>Timeline</th>
            <th>Milestone</th>
          </tr>
        </thead>
        <tbody>
          {plan.map(([date, task], idx) => (
            <tr className="reveal" key={task}>
              <td className="time-cell">0{idx + 1}</td>
              <td className="time-cell">{date}</td>
              <td>{task}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Subpage>
)

export const Schools = () => (
  <Subpage
    eyebrow="Academic Programmes"
    title="Winter & Summer Schools"
    lead="Flagship intensive schools uniting Kathmandu University’s seven schools with international laboratories and educators."
    bg="white"
  >
    <div className="lecture-grid" style={{ marginBottom: '3rem' }}>
      <article className="lecture-card reveal-left">
        <p className="eyebrow">11–15 January 2027 · Online</p>
        <h3>International Winter School 2027</h3>
        <p className="lecture-subtitle">Theme: Tackling Cancer Through Interdisciplinary Lenses</p>
        <p className="text-secondary">
          Delivered daily from 18:45 – 21:45 NPT (07:00 – 10:00 CST) by IEF in collaboration with LSDTC, Instituto
          Politécnico Nacional, Mexico, alongside support from the UNESCO Chair in Teacher Education.
        </p>
        <a className="editorial-link" href="/#schedule">
          Jump to 5-Day Schedule →
        </a>
      </article>

      <article className="lecture-card reveal-right" style={{ background: 'var(--sand)' }}>
        <p className="eyebrow">Upcoming Track</p>
        <h3>Summer School</h3>
        <p className="lecture-subtitle">Details to be announced</p>
        <p className="text-secondary" style={{ marginBottom: 0 }}>
          Future seasonal schools will extend IEF’s interdisciplinary model to new cross-faculty themes following the
          completion of the 2027 Cancer Research Initiative and National Policy Dialogue.
        </p>
      </article>
    </div>

    <h3 className="people-label reveal">Winter School 2027 Tentative Schedule</h3>
    <ScheduleTable />
  </Subpage>
)

export const Events = () => (
  <Subpage
    eyebrow="Programme Milestones"
    title="2026–2027 Timeline & Events"
    lead="Status is updated automatically relative to the current date."
  >
    <EventsList filterable />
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

export const Members = () => (
  <Subpage
    eyebrow="Established 17 November 2026"
    title="Boards & Organising Teams"
    lead="Students representing all seven schools of Kathmandu University across the Executive Board, Editorial Board, and Media Production Team."
  >
    {boards.map((board) => (
      <div key={board.title} style={{ marginBottom: '3.25rem' }}>
        <h2 className="people-label reveal">{board.title}</h2>
        <div className="people-grid-3" style={{ marginBottom: 0 }}>
          {board.roles.map(([role, people]) => (
            <article className="person-card reveal-scale" key={role} style={{ textAlign: 'left' }}>
              <p className="person-role">{role}</p>
              <ul className="detail-list">
                {people.map(([name, school]) => (
                  <li className="reveal" key={name} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span>{name}</span>
                    <strong style={{ color: 'var(--teal)', fontFamily: 'var(--sans)', fontSize: '0.75rem' }}>
                      {school}
                    </strong>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    ))}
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
