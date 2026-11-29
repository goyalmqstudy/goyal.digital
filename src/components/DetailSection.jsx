import { Children } from 'react'

function hasClass(element, className) {
  return typeof element.props?.className === 'string'
    && element.props.className.split(/\s+/).includes(className)
}

function getText(children) {
  return Children.toArray(children)
    .map(child => {
      if (typeof child === 'string' || typeof child === 'number') return String(child)
      return child?.props?.children ? getText(child.props.children) : ''
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export default function DetailSection({ children, className }) {
  const elements = Children.toArray(children)
  const headingIndex = elements.findIndex(element => element.type === 'h2')
  const introIndex = elements.findIndex(element => hasClass(element, 'detail-section-intro'))
  const heading = headingIndex < 0 ? null : elements[headingIndex]
  const intro = introIndex < 0 ? null : elements[introIndex]
  const headingLabel = heading ? getText(heading.props.children) : ''
  const body = elements.filter((_, index) => index !== headingIndex && index !== introIndex)
  const sectionClassName = [
    className,
    intro ? 'detail-section--with-intro' : '',
  ].filter(Boolean).join(' ')

  return (
    <article className={sectionClassName}>
      {heading || intro ? (
        <header className="detail-section-heading">
          <span className="detail-section-index" data-chapter-label={headingLabel} aria-hidden="true"></span>
          {heading}
          {intro}
        </header>
      ) : null}
      <div className="detail-section-body">{body}</div>
    </article>
  )
}
