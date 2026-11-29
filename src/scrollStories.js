const storySelectors = [
  '.hero-content',
  '.hero-showcase',
  '.section-heading',
  '.about-copy',
  '.expertise-grid article',
  '.timeline article',
  '.project-info',
  '.project-visual',
  '.education-list article',
  '.contact-inner',
  '.detail-hero-content',
  '.detail-story-visual',
  '.detail-content:not(.detail-content--actions) .detail-section',
  '.detail-related-card',
].join(', ')

export function setupScrollStories() {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (
    !('IntersectionObserver' in window)
    || !CSS.supports('translate', '0 1px')
    || !CSS.supports('scale', '1')
  ) return () => {}

  const elements = [...document.querySelectorAll(storySelectors)]
  const active = new Map()
  const positions = new Map()
  let observer
  let frame = 0

  function reset(element) {
    element.classList.remove('scroll-story-active')
    element.style.removeProperty('--story-y')
    element.style.removeProperty('--story-opacity')
    element.style.removeProperty('--story-scale')
  }

  function render() {
    frame = 0
    const height = document.documentElement.clientHeight
    const updates = [...active].filter(([element]) => !element.matches(':focus-within')).map(([element, previousY]) => {
      const top = element.getBoundingClientRect().top - previousY
      const progress = Math.max(0, Math.min(1, (height - top) / (height * 0.65)))
      const eased = progress * progress * (3 - 2 * progress)
      return {
        element,
        y: (1 - eased) * 28,
        opacity: 0.7 + eased * 0.3,
        scale: 0.97 + eased * 0.03,
      }
    })
    updates.forEach(({ element, y, opacity, scale }) => {
      active.set(element, y)
      positions.set(element, y)
      element.style.setProperty('--story-y', `${y}px`)
      element.style.setProperty('--story-opacity', String(opacity))
      element.style.setProperty('--story-scale', String(scale))
      element.classList.add('scroll-story-active')
    })
  }

  function schedule() {
    if (!frame && active.size) frame = requestAnimationFrame(render)
  }

  function stop() {
    observer?.disconnect()
    observer = undefined
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    document.removeEventListener('focusout', schedule)
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    elements.forEach(reset)
    active.clear()
    positions.clear()
  }

  function configure() {
    stop()
    if (!motion.matches) return
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!active.has(entry.target)) active.set(entry.target, positions.get(entry.target) ?? 0)
        } else {
          active.delete(entry.target)
        }
      })
      schedule()
    }, { rootMargin: '100px 0px' })
    elements.forEach(element => observer.observe(element))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    document.addEventListener('focusout', schedule)
  }

  motion.addEventListener('change', configure)
  configure()
  return () => {
    motion.removeEventListener('change', configure)
    stop()
  }
}
