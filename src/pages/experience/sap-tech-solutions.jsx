import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Full-Stack Developer Intern</p>
            <h1 className="detail-title">SAP Tech Solutions</h1>
            <p className="detail-subtitle">Building modern web applications across frontend and backend technologies.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Full-Stack Developer</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Period</span>
                <span className="detail-meta-value">May – Aug 2025</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Type</span>
                <span className="detail-meta-value">Internship</span>
              </div>
            </div>

            <div className="detail-breadcrumb">
              <a href="../index.html#experience">Back to Experience</a>
            </div>
          </div>
          {storyVisual}
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2><span className="detail-heading-accent">Overview</span></h2>
            <p className="detail-section-intro">During my internship at SAP Tech Solutions, I worked as a full-stack developer building and maintaining modern web applications. This role provided hands-on experience across the entire technology stack, from frontend interface development to backend architecture.</p>
            <p className="detail-copy-text">Working with experienced engineers, I gained practical knowledge of professional development workflows, testing practices, and the considerations that go into production-ready applications.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Key Responsibilities</h2>
            <p className="detail-copy-text">My work encompassed both frontend and backend development:</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Frontend Development</h3>
                <p>Building UI components, implementing user interfaces, and ensuring responsive, accessible designs.</p>
              </div>
              <div className="detail-feature">
                <h3>Backend Development</h3>
                <p>API design, server-side logic, database integration, and system architecture.</p>
              </div>
              <div className="detail-feature">
                <h3>Quality Assurance</h3>
                <p>Testing, debugging, code reviews, and documentation to ensure production quality.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-section-intro">The projects utilised a modern, full-stack technology approach enabling scalable application development.</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>Frontend</h3>
                <div className="detail-technologies">
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Backend</h3>
                <div className="detail-technologies">
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>APIs</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Tools & Practices</h3>
                <div className="detail-technologies">
                  <span>SQL</span>
                  <span>Git</span>
                  <span>Testing</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technical Learning</h2>
            <p className="detail-section-intro">This internship significantly advanced my full-stack development capabilities and understanding of professional software engineering.</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Full-Stack Architecture</h3>
                <p>Understanding how frontend and backend components interact, API design principles, and RESTful conventions for scalable applications.</p>
              </div>
              <div className="detail-challenge">
                <h3>Backend Systems</h3>
                <p>Database design, query optimisation, server-side logic, and considerations for performance and reliability at scale.</p>
              </div>
              <div className="detail-challenge">
                <h3>Quality & Testing</h3>
                <p>Testing strategies, debugging techniques, code reviews, and practices ensuring production-ready quality.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Professional Development</h2>
            <p className="detail-copy-text">Beyond technical skills, this experience reinforced important professional development principles:</p>

            <ul className="detail-list">
              <li>Clear communication with teammates and stakeholders</li>
              <li>Taking ownership of tasks and following through to completion</li>
              <li>Writing maintainable, well-documented, and clean code</li>
              <li>Learning from feedback and constructive code reviews</li>
              <li>Understanding business requirements and user needs</li>
              <li>Time management and working within team workflows</li>
              <li>Problem-solving and debugging techniques</li>
              <li>Continuous improvement mindset in development practices</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-content--actions detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <div className="detail-cta">
              <a href="../index.html#projects" className="button button-primary">View All Projects</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
