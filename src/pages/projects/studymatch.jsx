import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Full-Stack Web Application</p>
            <h1 className="detail-title">StudyMatch</h1>
            <p className="detail-subtitle">Helping students find study partners through shared units and availability.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Backend Developer</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Technologies</span>
                <span className="detail-meta-value">React · Node.js · MongoDB</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Context</span>
                <span className="detail-meta-value">Macquarie University</span>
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
            <h2>The <span className="detail-heading-accent">Problem</span></h2>
            <p className="detail-section-intro">University students often struggle to find compatible study partners. While shared subjects and overlapping schedules are essential for effective collaboration, there's no built-in mechanism to connect students with similar academic needs and time availability.</p>
            <p className="detail-copy-text">Traditional approaches—posting on forums or asking in class—are inefficient and don't scale. Students waste time searching when they could be studying.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>How <span className="detail-heading-accent">It Works</span></h2>
            <p className="detail-section-intro">StudyMatch uses an intelligent matching algorithm to recommend compatible study partners based on shared subjects, availability, and study preferences.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Smart Matching</h3>
                <p>Algorithm finds students with overlapping units and compatible schedules.</p>
              </div>
              <div className="detail-feature">
                <h3>Secure Authentication</h3>
                <p>University email verification ensures community trust and legitimacy.</p>
              </div>
              <div className="detail-feature">
                <h3>Group Organization</h3>
                <p>Tools to form and manage study groups directly within the application.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--white detail-screenshot-section" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Application <span className="detail-heading-accent">Screenshots</span></h2>
            <p className="detail-section-intro">Key parts of the StudyMatch experience, from finding compatible students to managing groups and handling study requests.</p>

            <div className="detail-slider" role="region" aria-label="StudyMatch application screenshots">
              <div className="detail-slider-viewport" tabIndex="0" role="group" aria-label="Screenshots, scroll horizontally">
                <div className="detail-slider-track">
              <figure className="detail-image-figure detail-slide" role="group" aria-label="Slide 1 of 4">
                <img src="../images/studymatch-dashboard.png" width="1413" height="768" alt="StudyMatch dashboard showing partner suggestions, study groups and recent activity" className="detail-image detail-screenshot" loading="lazy" />
                <figcaption>Dashboard with partner recommendations, study groups and recent activity</figcaption>
              </figure>
              <figure className="detail-image-figure detail-slide" role="group" aria-label="Slide 2 of 4">
                <img src="../images/studymatch-find-partners.png" width="1411" height="768" alt="StudyMatch find partners page showing compatible COMP1000 students" className="detail-image detail-screenshot" loading="lazy" />
                <figcaption>Compatible partner discovery based on shared units and availability</figcaption>
              </figure>
              <figure className="detail-image-figure detail-slide" role="group" aria-label="Slide 3 of 4">
                <img src="../images/studymatch-groups.png" width="1414" height="768" alt="StudyMatch group overview showing weekly availability and members" className="detail-image detail-screenshot" loading="lazy" />
                <figcaption>Study group overview with shared availability and members</figcaption>
              </figure>
              <figure className="detail-image-figure detail-slide" role="group" aria-label="Slide 4 of 4">
                <img src="../images/studymatch-inbox.png" width="1408" height="768" alt="StudyMatch inbox showing a received study match request" className="detail-image detail-screenshot" loading="lazy" />
                <figcaption>Inbox workflow for accepting or declining study requests</figcaption>
              </figure>
                </div>
              </div>
              <div className="detail-slider-controls">
                <button className="detail-slider-button detail-slider-prev" type="button" aria-label="Previous screenshot">←</button>
                <p className="detail-slider-status" aria-live="polite">1 / 4</p>
                <button className="detail-slider-button detail-slider-next" type="button" aria-label="Next screenshot">→</button>
              </div>
              <div className="detail-slider-progress" aria-hidden="true"><span></span></div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Key Features</h2>
            <ul className="detail-list">
              <li><strong>Student Registration</strong> — University email verification and secure authentication</li>
              <li><strong>Onboarding</strong> — Guided setup process for new users</li>
              <li><strong>Unit Selection</strong> — Browse and select the subjects you're studying</li>
              <li><strong>Availability Input</strong> — Define your weekly schedule and study preferences</li>
              <li><strong>Intelligent Matching</strong> — Ranked recommendations based on compatibility</li>
              <li><strong>Match Requests</strong> — Send and receive study partnership requests</li>
              <li><strong>Study Groups</strong> — Organise and manage group study sessions</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>Frontend</h3>
                <ul className="detail-technologies">
                  <li>React</li>
                  <li>JavaScript</li>
                  <li>Responsive Design</li>
                </ul>
              </div>
              <div className="detail-tech-block">
                <h3>Backend</h3>
                <ul className="detail-technologies">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>RESTful API</li>
                </ul>
              </div>
              <div className="detail-tech-block">
                <h3>Data</h3>
                <ul className="detail-technologies">
                  <li>MongoDB</li>
                  <li>Database Design</li>
                  <li>Authentication</li>
                </ul>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technical Challenges</h2>
            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Matching Algorithm</h3>
                <p>Designing an efficient algorithm to find compatible pairs from hundreds of users required careful consideration of database queries and computational complexity.</p>
              </div>
              <div className="detail-challenge">
                <h3>Scalability</h3>
                <p>Building a system that could handle growing numbers of students and their data required proper database indexing and API optimisation.</p>
              </div>
              <div className="detail-challenge">
                <h3>User Experience</h3>
                <p>Making the onboarding process smooth enough that users would complete it, while gathering sufficient data for effective matching.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section detail-cta-section">
            <h2>Try <span className="detail-heading-accent">StudyMatch</span></h2>
            <p className="detail-section-intro">The application is live and available for use by Macquarie University students.</p>
            <div className="detail-actions">
              <a href="https://studymatch-lrjk.onrender.com/" target="_blank" rel="noreferrer" className="button button-primary">Visit StudyMatch <span aria-hidden="true">↗</span></a>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-related">
        <div className="container">
          <h2 className="detail-related-title">More Work</h2>
          <p className="detail-related-hint">Scroll to explore <span aria-hidden="true">→</span></p>
          <div className="detail-related-grid" role="region" aria-label="More work" tabIndex="0">
            <a href="./histopathology.html" className="detail-related-card">
              <div className="detail-related-label">Research Project</div>
              <h3>Colorectal Histopathology Classification</h3>
              <p>Deep learning research using computer vision and transfer learning.</p>
            </a>
            <a href="./pace-admin-dashboard.html" className="detail-related-card">
              <div className="detail-related-label">Industry Project</div>
              <h3>COMP3850 — PACE</h3>
              <p>Real-world computing project through Macquarie University.</p>
            </a>
            <a href="./adiona-dashboard.html" className="detail-related-card">
              <div className="detail-related-label">Analytics Dashboard</div>
              <h3>Routing Optimisation Analytics</h3>
              <p>Transport routing analytics with multi-scenario comparison.</p>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
