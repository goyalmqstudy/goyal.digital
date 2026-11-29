import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Frontend Developer Intern</p>
            <h1 className="detail-title">Adiona</h1>
            <p className="detail-subtitle">Developing dashboard interfaces that make transport-routing data easier to compare.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Frontend Developer</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Period</span>
                <span className="detail-meta-value">Aug – Dec 2025</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Program</span>
                <span className="detail-meta-value">NSW Skills for Net Zero</span>
              </div>
            </div>

            <div className="detail-breadcrumb">
              <a href="./index.html">Back to Experience overview</a>
            </div>
          </div>
          {storyVisual}
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2><span className="detail-heading-accent">Overview</span></h2>
            <p className="detail-section-intro">During my internship at Adiona, I worked as a frontend developer on the transport routing optimisation analytics platform. My role involved building Vue.js components and features that transformed complex optimisation data into meaningful, comparable visualisations for end users.</p>
            <p className="detail-copy-text">This opportunity, supported by the NSW Skills for Net Zero – CSIRO program, provided direct experience working with senior frontend developers on professional-grade applications handling real-world datasets.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Key Contributions</h2>
            <p className="detail-copy-text">My work focused on frontend implementation and user experience improvements:</p>

            <ul className="detail-list">
              <li>Developed Vue.js analytics dashboard components</li>
              <li>Implemented data visualisation for routing optimisation results</li>
              <li>Built comparison features between optimised and non-optimised scenarios</li>
              <li>Enabled multi-scenario comparisons and analysis</li>
              <li>Visualised carbon emissions and driving distance metrics</li>
              <li>Implemented route and stop information displays</li>
              <li>Developed functionality for comparing unrelated datasets</li>
              <li>Built CSV export features for data analysis</li>
              <li>Improved component structure and UI/UX design</li>
              <li>Collaborated on code reviews and best practices</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-section-intro">The project utilised modern frontend technologies for building interactive data visualisations:</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>Frontend</h3>
                <div className="detail-technologies">
                  <span>Vue.js</span>
                  <span>JavaScript</span>
                  <span>CSS</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Data & Visualisation</h3>
                <div className="detail-technologies">
                  <span>JSON</span>
                  <span>Data Processing</span>
                  <span>Charts & Graphs</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Tools & Workflow</h3>
                <div className="detail-technologies">
                  <span>Git</span>
                  <span>Version Control</span>
                  <span>Web APIs</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--white" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>From <span className="detail-heading-accent">scenario</span> to comparison</h2>
            <p className="detail-section-intro">A simplified workflow for exploring transport-routing results, without exposing operational dashboard data.</p>
            <ol className="experience-role-flow experience-role-flow--wide" aria-label="Routing analysis workflow illustration">
              <li><span>01</span><strong>Select</strong><small>Choose the scenarios to review.</small></li>
              <li><span>02</span><strong>Compare</strong><small>Inspect distance and emissions metrics.</small></li>
              <li><span>03</span><strong>Review</strong><small>Explore route details and export results.</small></li>
            </ol>
            <p className="experience-illustration-note">Workflow illustration based on the described features; not a screenshot of the product.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Professional Development</h2>
            <p className="detail-section-intro">Working under the guidance of experienced frontend developers, I gained practical exposure to professional development workflows and best practices.</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Frontend Architecture</h3>
                <p>Component-driven architecture, reusability patterns, and how well-designed components reduce code duplication and improve maintainability.</p>
              </div>
              <div className="detail-challenge">
                <h3>Data-First Development</h3>
                <p>Working with large JSON datasets, data visualisation best practices, and ensuring performance with real-world data at scale.</p>
              </div>
              <div className="detail-challenge">
                <h3>Professional Practices</h3>
                <p>Git workflows, code reviews, constructive feedback, meeting requirements, and understanding how frontend architecture impacts user experience.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Impact</h2>
            <p className="detail-copy-text">The dashboard enables Adiona's clients to visualise and understand complex transport optimisation results. By presenting data in an accessible format, the application helps stakeholders make informed decisions about routing strategies and their environmental impact.</p>
            <p className="detail-copy-text">My contributions to the UI/UX and component structure helped improve the overall usability and reliability of the platform, reinforcing the importance of clean, maintainable code in production environments.</p>

            <div className="detail-cta" style={{ marginTop: '48px' }}>
              <a href="../projects/adiona-dashboard.html" className="button button-primary">View Project</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
