import { useEffect, useRef, useState } from 'react'
import { setupInteractions } from './interactions.js'
import { setupScrollStories } from './scrollStories.js'
import Home from './pages/index.jsx'
import AdionaProject from './pages/projects/adiona-dashboard.jsx'
import Histopathology from './pages/projects/histopathology.jsx'
import Pace from './pages/projects/pace-admin-dashboard.jsx'
import StudyMatch from './pages/projects/studymatch.jsx'
import AdionaExperience from './pages/experience/adiona.jsx'
import MacquarieResearch from './pages/experience/macquarie-research.jsx'
import Sap from './pages/experience/sap-tech-solutions.jsx'
import Vihu from './pages/experience/vihu-ai.jsx'

const pages = {
  'index.html': Home,
  'projects/adiona-dashboard.html': AdionaProject,
  'projects/histopathology.html': Histopathology,
  'projects/pace-admin-dashboard.html': Pace,
  'projects/studymatch.html': StudyMatch,
  'experience/adiona.html': AdionaExperience,
  'experience/macquarie-research.html': MacquarieResearch,
  'experience/sap-tech-solutions.html': Sap,
  'experience/vihu-ai.html': Vihu,
}

function Header({ home }) {
  const prefix = home ? '' : '../index.html'
  const [open, setOpen] = useState(false)
  const button = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal }
    document.documentElement.classList.add('menu-ready')
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        button.current?.focus()
      }
    }, options)
    window.addEventListener('resize', () => {
      if (!window.matchMedia('(max-width: 760px)').matches) setOpen(false)
    }, options)
    window.addEventListener('pageshow', () => setOpen(false), options)
    return () => {
      controller.abort()
      document.documentElement.classList.remove('menu-ready')
    }
  }, [open])

  function closeMenu(event) {
    const anchor = event.target.closest('a[href]')
    if (!anchor || !open) return
    setOpen(false)
    if (anchor.hash && anchor.origin === location.origin && anchor.pathname === location.pathname) {
      document.getElementById(anchor.hash.slice(1))?.focus({ preventScroll: true })
    }
  }

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href={home ? '#home' : '../index.html'} aria-label="goyal.digital, home"><img className="brand-mark" src={home ? 'images/goyal-logo.png' : '../images/goyal-logo.png'} width="28" height="28" alt="" /><span>goyal.digital</span></a>
        <button ref={button} className="menu-button" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          <span className="menu-line"></span><span className="menu-line"></span>
          <span className="sr-only">Open menu</span>
        </button>
        <div className={`nav-links${open ? ' open' : ''}`} id="nav-links" onClick={closeMenu}>
          {['Home', 'About', 'Expertise', 'Experience', 'Projects', 'Education', 'Contact'].map(label =>
            <a key={label} className={label === 'Contact' ? 'nav-contact' : undefined} href={`${prefix}#${label.toLowerCase()}`}>{label}</a>
          )}
        </div>
      </nav>
    </header>
  )
}

export default function App({ page }) {
  useEffect(() => setupInteractions(), [])
  useEffect(() => setupScrollStories(), [])
  const Page = pages[page]
  if (!Page) throw new Error(`Unknown page: ${page}`)
  const home = page === 'index.html'
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header home={home} />
      <Page />
      <footer>
        <div className="container">
          <p>© <span id="year">2027</span> Lakshya Goyal. All rights reserved.</p>
          <a href={home ? '#home' : '../index.html#home'}>Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export function pageFromPath(pathname) {
  return Object.keys(pages).find(page => pathname.endsWith('/' + page)) || (pathname.endsWith('/') ? 'index.html' : null)
}

export const pagePaths = Object.keys(pages)
