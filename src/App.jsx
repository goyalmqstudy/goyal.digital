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
import ExperienceIndex from './pages/experience/index.jsx'
import ProjectsIndex from './pages/projects/index.jsx'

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
  'experience/index.html': ExperienceIndex,
  'projects/index.html': ProjectsIndex,
}

const detailStoryVisuals = {
  'projects/studymatch.html': {
    label: 'PRODUCT / MATCHING',
    title: 'Find your study match.',
    caption: 'Shared units and availability, brought into one clear experience.',
    diagramTitle: 'Find the right study connection.',
    imageAlt: 'A diagram showing StudyMatch connecting students through shared units and availability',
    steps: ['Shared units', 'Available time', 'Study together'],
  },
  'projects/histopathology.html': {
    label: 'RESEARCH / MODEL EVALUATION',
    title: 'Read the evidence.',
    caption: 'The research poster maps the dataset, evaluation, and observed limitations.',
    image: '../images/muri-research-poster.png',
    imageAlt: 'Macquarie University research poster on colorectal histopathology image classification',
    fit: 'contain',
  },
  'projects/pace-admin-dashboard.html': {
    label: 'INDUSTRY PROJECT / ADMIN',
    title: 'A clearer view of daily operations.',
    caption: 'Lead management · Workflow automation · Document handling.',
    diagramTitle: 'One dashboard. Three workflows.',
    imageAlt: 'A diagram showing lead management, workflow automation, and document management',
    steps: ['Leads', 'Workflows', 'Documents'],
  },
  'projects/adiona-dashboard.html': {
    label: 'PRODUCT / ROUTE ANALYTICS',
    title: 'Compare the route outcomes.',
    caption: 'Transport optimisation data, surfaced for review.',
    diagramTitle: 'Turn route data into a clear comparison.',
    imageAlt: 'A diagram showing a routing analysis moving from scenario selection to comparison and review',
    steps: ['Select', 'Compare', 'Review'],
  },
  'experience/adiona.html': {
    label: 'INTERNSHIP / FRONTEND',
    title: 'Bring routing data into view.',
    caption: 'Interface work for transport optimisation analytics.',
    diagramTitle: 'Make complex routing results easier to inspect.',
    imageAlt: 'A diagram showing routing results being selected, compared, and reviewed',
    steps: ['Select', 'Compare', 'Review'],
  },
  'experience/macquarie-research.html': {
    label: 'RESEARCH INTERNSHIP / MURI',
    title: 'Research in practice.',
    caption: 'Model evaluation presented with the people behind it.',
    image: '../images/mq-presentation-1.png',
    imageAlt: 'Lakshya presenting colorectal histopathology research at Macquarie University',
  },
  'experience/sap-tech-solutions.html': {
    label: 'INTERNSHIP / FULL STACK',
    title: 'Build across the stack.',
    caption: 'Frontend · Backend · Quality assurance.',
    diagramTitle: 'From interface to the system.',
    imageAlt: 'A diagram connecting frontend interfaces, backend services, and quality assurance',
    steps: ['Interface', 'Services', 'Quality'],
  },
  'experience/vihu-ai.html': {
    label: 'MENTORSHIP / ARTIFICIAL INTELLIGENCE',
    title: 'Learn. Apply. Evaluate.',
    caption: 'A guided path from machine-learning fundamentals to practical evaluation.',
    diagramTitle: 'A practical learning loop.',
    imageAlt: 'A diagram showing learning fundamentals, applying methods, and evaluating results',
    steps: ['Learn', 'Apply', 'Evaluate'],
  },
  'projects/index.html': {
    label: 'PROJECTS / SELECTED WORK',
    title: 'Intent to evidence.',
    caption: 'Product work, research, and team delivery.',
    diagramTitle: 'Understand the need. Make the next step clearer.',
    imageAlt: 'A conceptual diagram showing project work moving from understanding a need to building and evaluating a solution',
    steps: ['Understand', 'Build', 'Evaluate'],
  },
}

function DetailStoryVisual({ page }) {
  const visual = detailStoryVisuals[page]

  if (!visual) return null

  return (
    <figure className={`detail-story-visual${visual.fit === 'contain' ? ' detail-story-visual--contain' : ''}`}>
      <div className="detail-story-visual-bar" aria-hidden="true">
        <span className="detail-story-visual-dots"><i></i><i></i><i></i></span>
        <span>{visual.label}</span>
        <span>01</span>
      </div>
      {visual.image ? (
        <div className="detail-story-visual-media">
          <img src={visual.image} alt={visual.imageAlt} fetchPriority="high" />
        </div>
      ) : (
        <div className="detail-story-visual-diagram" role="img" aria-label={visual.imageAlt}>
          <p>{visual.diagramTitle}</p>
          <div className="detail-story-visual-steps">
            {visual.steps.map((step, index) => (
              <div className="detail-story-visual-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      <figcaption className="detail-story-visual-caption">
        <strong>{visual.title}</strong>
        <span>{visual.caption}</span>
      </figcaption>
    </figure>
  )
}

function Header({ home, page }) {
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
    <header className={`site-header${home ? ' nav-theme-dark' : ''}`}>
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href={home ? '#home' : '../index.html'} aria-label="goyal.digital, home"><img className="brand-mark" src={home ? 'images/goyal-logo.png' : '../images/goyal-logo.png'} width="28" height="28" alt="" /><span>goyal.digital</span></a>
        <button ref={button} className="menu-button" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          <span className="menu-line"></span><span className="menu-line"></span>
          <span className="sr-only">Open menu</span>
        </button>
        <div className={`nav-links${open ? ' open' : ''}`} id="nav-links" onClick={closeMenu}>
          {['Home', 'About', 'Expertise', 'Experience', 'Projects', 'Education', 'Contact'].map(label => {
            const href = label === 'Experience'
              ? home ? 'experience/index.html' : page.startsWith('experience/') ? './index.html' : '../experience/index.html'
              : label === 'Projects'
                ? home ? 'projects/index.html' : page.startsWith('projects/') ? './index.html' : '../projects/index.html'
                : `${prefix}#${label.toLowerCase()}`
            return (
              <a
                key={label}
                className={label === 'Contact' ? 'nav-contact' : undefined}
                href={href}
                aria-current={
                  (page.startsWith('experience/') && label === 'Experience')
                  || (page.startsWith('projects/') && label === 'Projects')
                    ? 'page'
                    : undefined
                }
              >{label}</a>
            )
          }
          )}
        </div>
      </nav>
    </header>
  )
}

function getDocumentTop(element) {
  if (!element.matches('.scene--stacking')) {
    return element.getBoundingClientRect().top + window.scrollY
  }

  let top = 0
  let current = element
  while (current) {
    top += current.offsetTop
    current = current.offsetParent
  }
  return top
}

function StoryProgress({ home, landing }) {
  const [chapters, setChapters] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const nav = useRef(null)
  const chapterElements = useRef([])

  useEffect(() => {
    const selector = home
      ? 'main > .scene[id]'
      : landing
        ? 'main > section[id]'
        : 'main > .detail-hero, main > .detail-content, main > .detail-related'
    const elements = [...document.querySelectorAll(selector)]
    const nextChapters = elements.map((element, index) => {
      if (!element.id) element.id = `story-chapter-${index + 1}`
      return {
        element,
        title: element.querySelector('h1, h2')?.innerText.trim().replace(/\s+/g, ' ') ?? '',
      }
    }).filter(chapter => chapter.title)
    chapterElements.current = nextChapters
    setChapters(nextChapters)

    let active = -1
    let frame = 0

    function update() {
      frame = 0
      const marker = (document.querySelector('.site-header')?.offsetHeight ?? 0)
        + (nav.current?.offsetHeight ?? 0)
        + 16
      let nextIndex = 0
      nextChapters.forEach((chapter, index) => {
        if (getDocumentTop(chapter.element) <= window.scrollY + marker) nextIndex = index
      })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        nextIndex = nextChapters.length - 1
      }

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = totalScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / totalScroll)) : 1
      nav.current?.style.setProperty('--story-progress', String(progress))
      nav.current?.querySelector('.story-progress-track')
        ?.setAttribute('aria-valuenow', String(Math.round(progress * 100)))

      if (nextIndex !== active) {
        active = nextIndex
        setActiveIndex(nextIndex)
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      chapterElements.current = []
    }
  }, [home, landing])

  function moveChapter(direction) {
    const next = activeIndex + direction
    const chapter = chapterElements.current[next]
    if (!chapter) return

    window.location.hash = chapter.element.id
  }

  const active = chapters[activeIndex]
  const number = value => String(value).padStart(2, '0')

  return (
    <nav
      ref={nav}
      className={`story-progress${chapters.length ? ' is-ready' : ''}${home ? ' nav-theme-dark' : ''}`}
      aria-label="Story chapters"
    >
      <div className="story-progress-inner container">
        <span className="story-progress-count">
          {chapters.length ? `${number(activeIndex + 1)} / ${number(chapters.length)}` : ''}
        </span>
        <span className="story-progress-title" aria-live="polite" aria-atomic="true">
          {active?.title ?? ''}
        </span>
        <div className="story-progress-controls">
          <button
            type="button"
            aria-label={`Previous chapter${activeIndex > 0 ? `: ${chapters[activeIndex - 1]?.title}` : ''}`}
            onClick={() => moveChapter(-1)}
            disabled={!activeIndex}
          >←</button>
          <button
            type="button"
            aria-label={`Next chapter${activeIndex < chapters.length - 1 ? `: ${chapters[activeIndex + 1]?.title}` : ''}`}
            onClick={() => moveChapter(1)}
            disabled={!chapters.length || activeIndex >= chapters.length - 1}
          >→</button>
        </div>
      </div>
      <span
        className="story-progress-track"
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      >
        <span />
      </span>
    </nav>
  )
}

export default function App({ page }) {
  useEffect(() => setupInteractions(), [])
  useEffect(() => setupScrollStories(), [])
  const Page = pages[page]
  if (!Page) throw new Error(`Unknown page: ${page}`)
  const home = page === 'index.html'
  const landing = page === 'experience/index.html' || page === 'projects/index.html'
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header home={home} page={page} />
      <StoryProgress home={home} landing={landing} />
      <Page storyVisual={home ? null : <DetailStoryVisual page={page} />} />
      <footer data-detail-nav="dark">
        <div className="container">
          <p>© <span id="year">2027</span> Lakshya Goyal. All rights reserved.</p>
          <a href={home ? '#home' : '../index.html#home'}>Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export function pageFromPath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const matchedPage = Object.keys(pages)
    .filter(page => normalizedPath.endsWith('/' + page))
    .sort((left, right) => right.length - left.length)[0]
  return matchedPage
    || (normalizedPath.endsWith('/experience') ? 'experience/index.html' : null)
    || (normalizedPath.endsWith('/projects') ? 'projects/index.html' : null)
    || (pathname.endsWith('/') ? 'index.html' : null)
}

export const pagePaths = Object.keys(pages)
