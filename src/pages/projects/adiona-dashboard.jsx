import DetailSection from '../../components/DetailSection.jsx'
import AdionaVideo from '../../components/AdionaVideo.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Frontend Development · Data Visualisation</p>
            <h1 className="detail-title">Routing Optimisation Analytics Dashboard</h1>
            <p className="detail-subtitle">A routing analytics dashboard for comparing transport optimisation scenarios.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Frontend Developer</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Technologies</span>
                <span className="detail-meta-value">Vue.js · JavaScript · JSON</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Context</span>
                <span className="detail-meta-value">Adiona Professional Project</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Year</span>
                <span className="detail-meta-value">2025</span>
              </div>
            </div>

            <div className="detail-breadcrumb">
              <a href="../index.html#projects">Back to Projects</a>
            </div>
          </div>
          {storyVisual}
        </div>
      </section>


      <section className="detail-content detail-theme--white" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Dashboard <span className="detail-heading-accent">in action</span></h2>
            <p className="detail-section-intro">See the routing optimisation dashboard and its scenario comparisons in action.</p>
            <AdionaVideo />
          </DetailSection>
        </div>
      </section>

      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>The <span className="detail-heading-accent">Problem</span></h2>
            <p className="detail-section-intro">Transport routing optimisation systems solve complex computational problems to find the most efficient delivery routes. However, the output of these systems—thousands of data points covering distances, emissions, routes, and stops—is difficult for stakeholders to interpret.</p>

            <p className="detail-copy-text"><strong>Stakeholders need to understand:</strong></p>
            <ul className="detail-list">
              <li>How much their routes improved with optimisation</li>
              <li>What the environmental impact of different scenarios is</li>
              <li>How multiple optimisation strategies compare</li>
              <li>Detailed information about specific routes and stops</li>
            </ul>
            <p className="detail-copy-text">Presenting raw data in spreadsheets or reports makes these comparisons difficult and time-consuming.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>How <span className="detail-heading-accent">It Works</span></h2>
            <p className="detail-section-intro">A Vue.js-based analytics dashboard that transforms complex routing data into interactive, visual comparisons. Rather than overwhelming users with numbers, the dashboard highlights insights that matter most: cost savings, environmental benefits, and operational improvements.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Scenario Comparison</h3>
                <p>Compare optimised routes against non-optimised baselines and analyse improvements.</p>
              </div>
              <div className="detail-feature">
                <h3>Multi-Scenario Analysis</h3>
                <p>Compare multiple optimisation strategies side-by-side with comprehensive metrics.</p>
              </div>
              <div className="detail-feature">
                <h3>Emissions Tracking</h3>
                <p>Visualise carbon emissions and environmental impact across different scenarios.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Key Features</h2>
            <p className="detail-copy-text">The dashboard provides comprehensive routing analytics capabilities:</p>

            <ul className="detail-list">
              <li><strong>Distance Metrics</strong> — Display total and per-stop driving distances</li>
              <li><strong>Route Details</strong> — Drill down into individual routes and stops for detailed analysis</li>
              <li><strong>Cross-Dataset Comparison</strong> — Compare results across different datasets and scenarios</li>
              <li><strong>CSV Export</strong> — Export data for further analysis in spreadsheet applications</li>
              <li><strong>Interactive Visualisations</strong> — Charts, tables, and metrics that update based on user selections</li>
              <li><strong>Responsive Design</strong> — Works across desktop, tablet, and mobile devices</li>
              <li><strong>Intuitive Navigation</strong> — Make complex data understandable to all users</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-section-intro">Built using modern frontend technologies with a focus on data processing and presentation.</p>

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
                <h3>Data</h3>
                <div className="detail-technologies">
                  <span>JSON</span>
                  <span>Data Processing</span>
                  <span>CSV Export</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Tools</h3>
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


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>My Contributions</h2>
            <p className="detail-copy-text">During my internship at Adiona, I contributed to multiple aspects of the dashboard:</p>

            <ul className="detail-list">
              <li>Developed core Vue.js components for data display and comparison</li>
              <li>Implemented data transformation and processing logic</li>
              <li>Built visualisation features for metrics and analytics</li>
              <li>Created export functionality for CSV and other formats</li>
              <li>Improved component structure for maintainability and reusability</li>
              <li>Enhanced user experience through iterative UI/UX improvements</li>
              <li>Collaborated with designers and backend developers</li>
              <li>Participated in code reviews and quality assurance</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Professional Learning</h2>
            <p className="detail-copy-text">This project reinforced important lessons about professional frontend development:</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Data-Driven Design</h3>
                <p>Visualisations must serve user needs and understanding, not just look impressive. Every visual element should have a purpose.</p>
              </div>
              <div className="detail-challenge">
                <h3>Component Reusability</h3>
                <p>Well-designed components reduce code duplication and improve maintainability across the entire application.</p>
              </div>
              <div className="detail-challenge">
                <h3>Performance & Scale</h3>
                <p>Large datasets require careful optimisation to maintain responsive interfaces and ensure users can work with real-world data.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--yellow" data-detail-nav="yellow">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Impact</h2>
            <p className="detail-copy-text">The dashboard enables Adiona's clients to make faster, more informed decisions about their transport operations. By presenting complex optimisation results in an accessible format, the platform helps businesses realise the value of route optimisation and understand the environmental benefits of their logistics improvements.</p>

            <div className="detail-cta" style={{ marginTop: '48px' }}>
              <a href="../experience/adiona.html" className="button button-primary">View Experience</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
