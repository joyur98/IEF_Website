import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Home, About, Journal, Projects, Contact, Programme } from './pages.jsx'
import { JoinModal } from './components.jsx'
import logo from './assets/logo.png'
import introLogo from './assets/intro-logo.jpg'

const navSections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['schedule', 'Schedule'],
  ['people', 'Academic Lineup'],
  ['post-school', 'Post School'],
]

export default function App() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const [menuPath, setMenuPath] = useState(null)
  const [join, setJoin] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [splashState, setSplashState] = useState('show') // 'show' -> 'fade' -> 'done'
  const menu = menuPath === pathname

  useEffect(() => {
    const t1 = setTimeout(() => setSplashState('fade'), 1350)
    const t2 = setTimeout(() => setSplashState('done'), 2200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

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
    // 'registration' follows 'post-school' and has no nav entry, so it keeps 'Post School' highlighted
    const ids = [...navSections.map(([id]) => id), 'registration']
    const updateActive = () => {
      if (window.scrollY < 100) {
        setActiveSection('home')
        return
      }
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id === 'registration' ? 'post-school' : id
        }
      }
      setActiveSection(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [pathname])

  // Bi-directional scroll-triggered reveal using direct viewport bounds (works on scroll down & up across all pages)
  useEffect(() => {
    const selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    const updateReveals = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight
      document.querySelectorAll(selector).forEach((el) => {
        if (!el.dataset.delaySet) {
          const idx = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0
          const step = el.tagName === 'TR' ? 30 : 65
          el.style.setProperty('--reveal-delay', `${Math.min(Math.max(idx, 0), 8) * step}ms`)
          el.dataset.delaySet = '1'
        }
        const rect = el.getBoundingClientRect()
        if (rect.top < vh - 40 && rect.bottom > 40) {
          el.classList.add('visible')
        } else {
          el.classList.remove('visible')
        }
      })
    }

    const raf = requestAnimationFrame(updateReveals)
    window.addEventListener('scroll', updateReveals, { passive: true })
    // Phones fire 'resize' whenever the address bar shows/hides; only react to real width changes
    let lastWidth = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === lastWidth) return
      lastWidth = window.innerWidth
      updateReveals()
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', updateReveals)
      window.removeEventListener('resize', onResize)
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
      {splashState !== 'done' && (
        <div className={'splash-screen' + (splashState === 'fade' ? ' fade-out' : '')} aria-hidden="true">
          <img className="splash-logo" src={introLogo} alt="Interdisciplinary Exchange Forum" />
        </div>
      )}
      <div className="scroll-progress" aria-hidden="true" />
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={(e) => handleSectionNav(e, 'home')}>
            <img src={logo} alt="IEF logo" />
            <span>
              IEF&apos;s WINTER SCHOOL <span className="brand-year">2027</span>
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
            <Link
              to="/programme"
              className={pathname === '/programme' ? 'active' : ''}
              onClick={() => setMenuPath(null)}
            >
              Programme
            </Link>
            <button
              type="button"
              className="btn btn-teal nav-cta"
              onClick={() => {
                setMenuPath(null)
                setJoin(true)
              }}
            >
              Register Now
            </button>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home onJoin={() => setJoin(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="reveal">
        <div className="container footer-inner">
          <div>
            International Winter School 2027 · <em>Tackling Cancer Through Interdisciplinary Lenses</em> · 11–15 January
            2027 · IEF (Kathmandu University) &amp; Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC), IPN Mexico
          </div>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/programme">Programme</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </footer>
      <JoinModal open={join} onClose={() => setJoin(false)} />
    </>
  )
}