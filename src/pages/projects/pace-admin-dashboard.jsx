import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Industry Project · University Collaboration</p>
            <h1 className="detail-title">COMP3850 — PACE</h1>
            <p className="detail-subtitle">A university-industry software project focused on an administration dashboard for business workflows.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Context</span>
                <span className="detail-meta-value">Macquarie University</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Backend Developer · Documentation Lead</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Year</span>
                <span className="detail-meta-value">2026</span>
              </div>
            </div>

            <div className="detail-breadcrumb">
              <a href="../index.html#projects">Back to Projects</a>
            </div>
          </div>
          {storyVisual}
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Project <span className="detail-heading-accent">Overview</span></h2>
            <p className="detail-section-intro">COMP3850 — PACE is a university industry collaboration project involving the development of a comprehensive administration dashboard for an external industry sponsor. The project brought together student developers, university supervisors, and industry stakeholders to solve real business challenges through software engineering.</p>
            <p className="detail-copy-text">The project provided practical experience in industry collaboration, requirements management, software engineering processes, and professional project delivery.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>The <span className="detail-heading-accent">Problem</span></h2>
            <p className="detail-section-intro">The external industry sponsor required a centralised digital environment to streamline business administration and operational workflows. Manual processes were inefficient, error-prone, and difficult to scale as the business grew.</p>

            <p className="detail-copy-text"><strong>Key pain points:</strong></p>
            <ul className="detail-list">
              <li>Fragmented data across multiple systems</li>
              <li>Manual, time-consuming administrative tasks</li>
              <li>Difficulty tracking and managing business processes</li>
              <li>Lack of visibility into operational metrics</li>
              <li>Communication gaps between teams</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>The <span className="detail-heading-accent">Solution</span></h2>
            <p className="detail-section-intro">A comprehensive web-based administration dashboard designed to centralise business operations and automate workflows.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Lead Management</h3>
                <p>Track and manage potential clients and opportunities with integrated contact history.</p>
              </div>
              <div className="detail-feature">
                <h3>Workflow Automation</h3>
                <p>Streamline onboarding, follow-ups, and task management with automated reminders.</p>
              </div>
              <div className="detail-feature">
                <h3>Document Management</h3>
                <p>Centralised handling of proposals, contracts, and business documents.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>My Contributions</h2>
            <p className="detail-copy-text">My work on this project encompassed multiple areas:</p>

            <ul className="detail-list">
              <li><strong>Requirements Analysis</strong> — Gathering and understanding business needs from stakeholders</li>
              <li><strong>Project Documentation</strong> — Creating clear technical specifications and architectural documentation</li>
              <li><strong>Backend Development</strong> — Supporting the development team with API and database work</li>
              <li><strong>Documentation Lead</strong> — Coordinating the creation of final project deliverables and ensuring clear, complete documentation</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Challenges & Solutions</h2>
            <p className="detail-section-intro">Industry projects present unique challenges different from academic coursework.</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Changing Requirements</h3>
                <p>Stakeholder needs evolved as the project progressed. Managing scope changes while maintaining progress required clear communication and documentation.</p>
              </div>
              <div className="detail-challenge">
                <h3>Team Coordination</h3>
                <p>Collaborating with multiple developers on shared codebase and ensuring consistency in a distributed team.</p>
              </div>
              <div className="detail-challenge">
                <h3>Stakeholder Communication</h3>
                <p>Translating between technical and business language to ensure alignment between development and sponsor expectations.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Professional Learning</h2>
            <p className="detail-copy-text">This project provided valuable lessons in professional software development:</p>

            <ul className="detail-list">
              <li>Real clients have complex, evolving requirements that must be managed carefully</li>
              <li>Clear communication between technical and business stakeholders is essential</li>
              <li>Documentation is not an afterthought—it's critical to project success and handover</li>
              <li>Team coordination and version control practices prevent many common problems</li>
              <li>Testing and quality assurance are investments that pay off</li>
              <li>Professional software projects involve constraints that academic projects often don't</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--yellow" data-detail-nav="yellow">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Outcome</h2>
            <p className="detail-copy-text">The PACE project successfully delivered a functional administration dashboard that addressed the sponsor's core business needs. Beyond the product itself, the project demonstrated how university-industry collaboration can bridge academic learning and professional practice.</p>

            <p className="detail-copy-text">This experience reinforced my understanding of the full software development lifecycle and the importance of requirements, design, implementation, testing, and documentation in professional engineering.</p>

            <div className="detail-cta" style={{ marginTop: '48px' }}>
              <a href="../index.html#experience" className="button button-primary">More Experience</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
