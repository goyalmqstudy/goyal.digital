import DetailSection from '../../components/DetailSection.jsx'

function ProjectMeta({ items }) {
  return (
    <dl className="project-case-meta">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function ProjectFlow({ label, steps }) {
  return (
    <ol className="project-flow" aria-label={label}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{step.title}</strong>
          <small>{step.description}</small>
        </li>
      ))}
    </ol>
  )
}

export default function ProjectsIndex() {
  return (
    <main id="main" tabIndex="-1" className="projects-index">
      <section id="projects-intro" className="detail-hero detail-theme--warm" data-detail-nav="dark">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Projects · Selected work</p>
            <h1 className="detail-title">Ideas, made useful.</h1>
            <p className="detail-subtitle">Four projects, different questions, one through-line: make complex work easier to understand, act on, or build together.</p>
            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Work</span>
                <span className="detail-meta-value">Software · Research · Collaboration</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Approach</span>
                <span className="detail-meta-value">Start with the need; show the evidence</span>
              </div>
            </div>
            <div className="detail-breadcrumb">
              <a href="#studymatch">Explore selected work</a>
            </div>
          </div>
          <figure className="detail-story-visual">
            <div className="detail-story-visual-bar" aria-hidden="true">
              <span className="detail-story-visual-dots"><i></i><i></i><i></i></span>
              <span>PROJECTS / SELECTED WORK</span>
              <span>01</span>
            </div>
            <div className="detail-story-visual-diagram" role="img" aria-label="A conceptual diagram showing a project moving from understanding a need to building and evaluating a solution">
              <p>Understand the need. Make the next step clearer.</p>
              <div className="detail-story-visual-steps">
                <div className="detail-story-visual-step"><span>01</span><strong>Understand</strong></div>
                <div className="detail-story-visual-step"><span>02</span><strong>Build</strong></div>
                <div className="detail-story-visual-step"><span>03</span><strong>Evaluate</strong></div>
              </div>
            </div>
            <figcaption className="detail-story-visual-caption">
              <strong>Intent to evidence.</strong>
              <span>Product work, research, and team delivery.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="project-arc" className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Four ways to make an idea work</h2>
            <p className="detail-section-intro">Move from a student-facing product to model evaluation, team delivery, and decision-support interfaces. Each story names the contribution and keeps outcomes grounded in what can be shown.</p>
            <nav className="project-chapter-links" aria-label="Project chapters">
              <a href="#studymatch"><span>01</span> StudyMatch <small>Product</small></a>
              <a href="#histopathology"><span>02</span> Histopathology <small>Research</small></a>
              <a href="#pace"><span>03</span> COMP3850 — PACE <small>Team project</small></a>
              <a href="#adiona-dashboard"><span>04</span> Adiona <small>Analytics</small></a>
            </nav>
          </DetailSection>
        </div>
      </section>

      <section id="studymatch" className="detail-content detail-theme--dark project-case" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>StudyMatch</h2>
            <p className="detail-section-intro">A student platform built around a practical question: who shares your units, and when are you both available to study?</p>
            <div className="project-case-content">
              <ProjectMeta items={[
                ['Role', 'Backend Developer'],
                ['Context', 'Macquarie University · 2026'],
                ['Stack', 'React · Node.js · MongoDB'],
              ]} />
              <p className="detail-copy-text">The product brings unit overlap and weekly availability into partner discovery, then supports the next step with study requests and groups.</p>
              <ProjectFlow
                label="StudyMatch product flow illustration"
                steps={[
                  { title: 'Set context', description: 'Choose units and availability.' },
                  { title: 'Find overlap', description: 'Explore compatible study partners.' },
                  { title: 'Make a plan', description: 'Send requests and organise groups.' },
                ]}
              />
              <p className="project-illustration-note">Product-flow illustration based on the described features; not a screenshot or usage result.</p>
              <div className="project-case-links">
                <a className="experience-role-link" href="./studymatch.html">Read the case study <span aria-hidden="true">→</span></a>
                <a className="experience-role-link" href="https://studymatch-lrjk.onrender.com/" target="_blank" rel="noreferrer">Visit the live project <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="histopathology" className="detail-content detail-theme--white project-case" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Colorectal histopathology classification</h2>
            <p className="detail-section-intro">A computer-vision research project evaluating pretrained models on histopathological image classification, with attention to the limits behind the results.</p>
            <div className="project-case-content">
              <ProjectMeta items={[
                ['Context', 'Macquarie University · MURI'],
                ['Focus', 'Transfer learning · Model evaluation'],
                ['Tools', 'Python · PyTorch'],
              ]} />
              <p className="detail-copy-text">The work includes dataset preparation, comparison of model approaches, and communication of findings and limitations. The research poster is the primary project artifact.</p>
              <figure className="project-research-poster">
                <a href="../images/muri-research-poster.png" target="_blank" rel="noreferrer" aria-label="Open the MURI research poster at full size">
                  <img
                    src="../images/muri-research-poster.png"
                    alt="MURI poster documenting the research question, dataset, model evaluation, and limitations"
                    width="5960"
                    height="4210"
                    loading="lazy"
                  />
                </a>
                <figcaption>Research artifact · Open the poster at full size for detail.</figcaption>
              </figure>
              <a className="experience-role-link" href="./histopathology.html">Read the research case study <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="pace" className="detail-content detail-theme--stone project-case" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>COMP3850 — PACE</h2>
            <p className="detail-section-intro">A university-industry team project focused on an administration dashboard and business workflows.</p>
            <div className="project-case-content">
              <ProjectMeta items={[
                ['Role', 'Backend Developer · Documentation Lead'],
                ['Context', 'Macquarie University · COMP3850'],
                ['Work', 'Requirements · API/database support · documentation'],
              ]} />
              <p className="detail-copy-text">The project called for coordination between a student team, university supervisors, and an external sponsor. My documented contribution centred on understanding requirements, supporting backend work, and coordinating project documentation.</p>
              <ProjectFlow
                label="PACE project process illustration"
                steps={[
                  { title: 'Clarify', description: 'Capture requirements and constraints.' },
                  { title: 'Coordinate', description: 'Support implementation across the team.' },
                  { title: 'Document', description: 'Make decisions and handover legible.' },
                ]}
              />
              <p className="project-illustration-note">Project-process illustration; it does not depict the sponsor’s product or assert an unverified outcome.</p>
              <a className="experience-role-link" href="./pace-admin-dashboard.html">Read the project case study <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="adiona-dashboard" className="detail-content detail-theme--deep-stone project-case" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Routing optimisation analytics</h2>
            <p className="detail-section-intro">Frontend work on an analytics dashboard that helps people compare transport-routing scenarios.</p>
            <div className="project-case-content">
              <ProjectMeta items={[
                ['Role', 'Frontend Developer'],
                ['Context', 'Adiona · 2025'],
                ['Stack', 'Vue.js · JavaScript · JSON'],
              ]} />
              <p className="detail-copy-text">The documented contribution includes Vue.js components for visualising scenario comparisons, route and stop information, emissions and distance metrics, and CSV export.</p>
              <ProjectFlow
                label="Routing analytics workflow illustration"
                steps={[
                  { title: 'Select', description: 'Choose the routes or scenarios to review.' },
                  { title: 'Compare', description: 'Inspect distance and emissions metrics.' },
                  { title: 'Export', description: 'Continue analysis with a CSV.' },
                ]}
              />
              <p className="project-illustration-note">Workflow illustration based on the documented features; not a screenshot of the product.</p>
              <a className="experience-role-link" href="./adiona-dashboard.html">Read the project case study <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="next-step" className="detail-content detail-theme--yellow" data-detail-nav="yellow">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Good work starts with a useful question.</h2>
            <p className="detail-section-intro">See the experiences behind these projects, or get in touch to talk about what comes next.</p>
            <div className="detail-cta">
              <a href="../experience/index.html" className="button button-primary">Explore experience</a>
              <a href="../index.html#contact" className="button button-secondary">Start a conversation</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
