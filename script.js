const header = document.querySelector('.site-header')
const menuButton = document.querySelector('.menu-button')
const navLinks = document.querySelector('.nav-links')
const navAnchors = [...document.querySelectorAll('.nav-links a')]
const mobileNav = window.matchMedia('(max-width: 760px)')

function setMenu(open) {
  navLinks.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', String(open))
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')))
  navLinks.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]')
    if (!anchor || !navLinks.classList.contains('open')) return

    setMenu(false)
    if (anchor.hash && anchor.origin === location.origin && anchor.pathname === location.pathname) {
      document.getElementById(anchor.hash.slice(1))?.focus({ preventScroll: true })
    }
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenu(false)
      menuButton.focus()
    }
  })
  window.addEventListener('resize', () => {
    if (!mobileNav.matches) setMenu(false)
  })
  window.addEventListener('pageshow', () => setMenu(false))
  document.documentElement.classList.add('menu-ready')
}

const homeSections = [...document.querySelectorAll('main > .scene[id]')]
const detailSections = [...document.querySelectorAll('[data-detail-nav], .detail-related, footer')]
const stickyScenes = document.querySelectorAll('.scene--stacking')
let scheduled = false

function updateHeader() {
  scheduled = false
  if (!header) return
  const edge = header.offsetHeight
  if (homeSections.length) {
    let active
    for (const section of homeSections) {
      if (section.getBoundingClientRect().top <= edge + 20) active = section
    }
    navAnchors.forEach(anchor => {
      if (anchor.hash === '#' + (active?.id ?? 'home')) anchor.setAttribute('aria-current', 'location')
      else anchor.removeAttribute('aria-current')
    })
  } else {
    const active = detailSections.find(section => {
      const rect = section.getBoundingClientRect()
      return rect.top <= edge && rect.bottom > edge
    })
    header.classList.toggle('detail-nav-dark', active?.dataset.detailNav === 'dark')
    header.classList.toggle('detail-nav-yellow', active?.dataset.detailNav === 'yellow')
  }
  header.classList.toggle('is-scrolled', window.scrollY > 12)
}

function scheduleHeader() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(updateHeader)
}

function updateStickyOffsets() {
  if (stickyScenes.length && !mobileNav.matches) {
    const viewportHeight = document.documentElement.clientHeight
    const headerHeight = header?.offsetHeight ?? 0
    // Long sections pin only after their bottom has entered the viewport.
    stickyScenes.forEach(scene => {
      const top = Math.min(headerHeight, viewportHeight - scene.offsetHeight)
      scene.style.setProperty('--scene-sticky-top', `${top}px`)
    })
  }
  scheduleHeader()
}

if (stickyScenes.length) {
  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(updateStickyOffsets)
    stickyScenes.forEach(scene => resizeObserver.observe(scene))
  }
  window.addEventListener('resize', updateStickyOffsets)
  updateStickyOffsets()
}

window.addEventListener('scroll', scheduleHeader, { passive: true })
window.addEventListener('resize', scheduleHeader)
window.addEventListener('pageshow', scheduleHeader)
updateHeader()

const year = document.querySelector('#year')
if (year) year.textContent = String(new Date().getFullYear())

document.querySelectorAll('.detail-slider').forEach(slider => {
  const viewport = slider.querySelector('.detail-slider-viewport')
  const slides = [...slider.querySelectorAll('.detail-slide')]
  const previousButton = slider.querySelector('.detail-slider-prev')
  const nextButton = slider.querySelector('.detail-slider-next')
  const status = slider.querySelector('.detail-slider-status')
  if (!viewport || slides.length < 2 || !previousButton || !nextButton || !status) return

  let slideIndex = 0
  let scrollScheduled = false

  function updateSlideIndex() {
    scrollScheduled = false
    const viewportLeft = viewport.getBoundingClientRect().left
    slideIndex = slides.reduce((closest, slide, index) =>
      Math.abs(slide.getBoundingClientRect().left - viewportLeft) <
      Math.abs(slides[closest].getBoundingClientRect().left - viewportLeft) ? index : closest, 0)
    status.textContent = `${slideIndex + 1} / ${slides.length}`
  }

  function showSlide(index) {
    slideIndex = (index + slides.length) % slides.length
    const left = viewport.scrollLeft + slides[slideIndex].getBoundingClientRect().left - viewport.getBoundingClientRect().left
    viewport.scrollTo({ left, behavior: 'auto' })
    status.textContent = `${slideIndex + 1} / ${slides.length}`
  }

  viewport.addEventListener('scroll', () => {
    if (scrollScheduled) return
    scrollScheduled = true
    requestAnimationFrame(updateSlideIndex)
  }, { passive: true })
  previousButton.addEventListener('click', () => showSlide(slideIndex - 1))
  nextButton.addEventListener('click', () => showSlide(slideIndex + 1))
  slider.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    showSlide(slideIndex + (event.key === 'ArrowLeft' ? -1 : 1))
  })
  updateSlideIndex()
  slider.setAttribute('aria-roledescription', 'carousel')
  slider.classList.add('slider-ready')
})

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observeReveal = (element, variant, delay = 0) => {
    element.classList.add('reveal', variant)
    if (delay) element.style.setProperty('--reveal-delay', `${delay}ms`)
  }

  const aboutHeading = document.querySelector('#about .section-heading')
  const aboutCopy = document.querySelector('.about-copy')
  const expertiseHeading = document.querySelector('#expertise .section-heading')
  const expertiseCards = document.querySelectorAll('.expertise-grid article')
  const experienceHeading = document.querySelector('#experience .section-heading')
  const experienceRows = document.querySelectorAll('.timeline article')
  const projectHeading = document.querySelector('#projects .section-heading')
  const projectCards = document.querySelectorAll('.project-feature')
  const educationHeading = document.querySelector('#education .section-heading')
  const educationRows = document.querySelectorAll('.education-list article')
  const contactContent = document.querySelector('.contact-inner')

  if (aboutHeading) observeReveal(aboutHeading, 'reveal-left')
  if (aboutCopy) observeReveal(aboutCopy, 'reveal-right')
  if (expertiseHeading) observeReveal(expertiseHeading, 'reveal-right')
  expertiseCards.forEach((card, index) => observeReveal(card, index % 2 === 0 ? 'reveal-right' : 'reveal-left', index * 100))
  if (experienceHeading) observeReveal(experienceHeading, 'reveal-left')
  experienceRows.forEach((row, index) => observeReveal(row, index % 2 === 0 ? 'reveal-left' : 'reveal-right', 0))
  if (projectHeading) observeReveal(projectHeading, 'reveal-up')
  projectCards.forEach((card, index) => {
    const visual = card.querySelector('.project-visual')
    const info = card.querySelector('.project-info')
    if (visual) observeReveal(visual, 'reveal-zoom')
    if (info) observeReveal(info, index % 2 === 0 ? 'reveal-right' : 'reveal-left')
  })
  if (educationHeading) observeReveal(educationHeading, 'reveal-left')
  educationRows.forEach((row, index) => observeReveal(row, index % 2 === 0 ? 'reveal-left' : 'reveal-right', 0))
  if (contactContent) observeReveal(contactContent, 'reveal-up')

  const detailSections = document.querySelectorAll('.detail-section')
  detailSections.forEach((section, index) => {
    const heading = section.querySelector('h2')
    const title = heading?.textContent.toLowerCase() ?? ''
    const variant =
      title?.includes('problem') ? 'reveal-right'
      : title?.includes('overview') || title?.includes('dataset') || title?.includes('research motivation') ? 'reveal-left'
      : title?.includes('implementation') || title?.includes('technology') || title?.includes('methodology') ? 'reveal-right'
      : title?.includes('screenshot') || title?.includes('presentation') || title?.includes('poster') ? 'reveal-zoom'
      : title?.includes('outcome') || title?.includes('impact') || title?.includes('disclaimer') ? 'reveal-up'
      : index % 2 === 0 ? 'reveal-left' : 'reveal-right'
    observeReveal(section, variant)
  })

  document.querySelectorAll('.detail-related-card').forEach((card, index) => {
    observeReveal(card, index % 2 === 0 ? 'reveal-left' : 'reveal-right')
  })

  document.querySelectorAll('.detail-slider, .detail-visual').forEach(element => {
    observeReveal(element, 'reveal-zoom')
  })

  const heroElements = document.querySelectorAll(
    '.hero .eyebrow, .hero h1, .hero .hero-intro, .hero .disciplines, .hero .actions, ' +
    '.detail-category, .detail-title, .detail-subtitle, .detail-meta, .detail-breadcrumb'
  )
  heroElements.forEach((element, index) => {
    element.classList.add('hero-entrance')
    element.style.setProperty('--reveal-delay', `${Math.min(index * 100, 400)}ms`)
  })

  const observer = new IntersectionObserver((entries, sharedObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      sharedObserver.unobserve(entry.target)
    })
  }, { threshold: 0 })

  document.querySelectorAll('.reveal, .scene--layered, .scene--transition').forEach(element => observer.observe(element))
}
