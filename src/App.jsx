import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Home, About, Schools, Events, Journal, Projects, Members, Contact } from './pages.jsx'
import { registrationFormUrl } from './data.js'
import logo from './assets/logo.png'

const navSections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['programme', 'Programme'],
  ['schedule', 'Schedule'],
  ['people', 'Organizers & Speakers'],
]

export default function App() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const [menuPath, setMenuPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menu = menuPath === pathname

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0
      document.documentElement.style.setProperty('--scroll-p', `${pct}%`)
      document.documentElement.style.setProperty('--scroll-y', `${Math.min(window.scrollY, 900)}px`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Accurate scroll-spy for active section highlight on Home
  useEffect(() => {
    if (pathname !== '/') return
    const ids = navSections.map(([id]) => id)
    const updateActive = () => {
      if (window.scrollY < 100) {
        setActiveSection('home')
        return
      }
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id
        }
      }
      setActiveSection(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [pathname])

  // Bi-directional staggered & directional scroll-triggered reveal (animates on scroll down and scroll up)
  useEffect(() => {
    const selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    const observed = new WeakSet()

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          } else {
            entry.target.classList.remove('visible')
          }
        })
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    )

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el)
          const idx = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0
          const step = el.tagName === 'TR' ? 30 : 65
          el.style.setProperty('--reveal-delay', `${Math.min(Math.max(idx, 0), 8) * step}ms`)
          io.observe(el)

          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight - 20 && rect.bottom > 20) {
            el.classList.add('visible')
          }
        }
      })
    }

    observeAll()
    const mo = new MutationObserver(observeAll)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  const handleSectionNav = (e, sectionId) => {
    e.preventDefault()
    setMenuPath(null)
    if (pathname === '/') {
      const target = document.getElementById(sectionId)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={(e) => handleSectionNav(e, 'home')}>
            <img src={logo} alt="IEF logo" />
            <span>
              IEF WINTER SCHOOL <span className="brand-year">2027</span>
            </span>
          </Link>

          <button
            className="burger"
            onClick={() => setMenuPath(menu ? null : pathname)}
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            ☰
          </button>

          <nav className={'nav-links' + (menu ? ' open' : '')}>
            {navSections.map(([id, label]) => (
              <a
                key={id}
                href={`/#${id}`}
                className={pathname === '/' && activeSection === id ? 'active' : ''}
                onClick={(e) => handleSectionNav(e, id)}
              >
                {label}
              </a>
            ))}
            <a
              className="btn btn-teal nav-cta"
              href={registrationFormUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuPath(null)}
            >
              Register Now
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/schools" element={<Schools />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/members" element={<Members />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="reveal">
        <div className="container footer-inner">
          <div>
            International Winter School 2027 · <em>Tackling Cancer Through Interdisciplinary Lenses</em> · 11–15 January
            2027 · IEF (Kathmandu University) &amp; LSDTC (IPN, Mexico)
          </div>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/schools">Schools</Link>
            <Link to="/events">Roadmap</Link>
            <Link to="/members">Teams</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
