import DetailSection from '../../components/DetailSection.jsx'

export default function ExperienceIndex() {
  return (
    <main id="main" tabIndex="-1" className="experience-index">
      <section id="experience-intro" className="detail-hero detail-theme--warm" data-detail-nav="dark">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Experience · 2024—2026</p>
            <h1 className="detail-title">From learning to contributing.</h1>
            <p className="detail-subtitle">A path through AI mentorship, software internships, and computer-vision research — grounded in the work and the people behind it.</p>
            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Focus</span>
                <span className="detail-meta-value">Software · Research · AI</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Story</span>
                <span className="detail-meta-value">Four experiences, one evolving practice</span>
              </div>
            </div>
            <div className="detail-breadcrumb">
              <a href="../projects/index.html">Explore selected projects</a>
            </div>
          </div>
          <figure className="detail-story-visual">
            <div className="detail-story-visual-bar" aria-hidden="true">
              <span className="detail-story-visual-dots"><i></i><i></i><i></i></span>
              <span>RESEARCH / MACQUARIE UNIVERSITY</span>
              <span>01</span>
            </div>
            <div className="detail-story-visual-media">
              <img
                src="../images/mq-presentation-1.png"
                alt="Lakshya presenting a colorectal histopathology research poster at Macquarie University"
                width="1254"
                height="1254"
                fetchPriority="high"
              />
            </div>
            <figcaption className="detail-story-visual-caption">
              <strong>Research in practice.</strong>
              <span>Sharing computer-vision research at Macquarie University.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="experience-arc" className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>A path through the work</h2>
            <p className="detail-section-intro">Each experience added a different lens: learn the foundations, build across a stack, make complex data easier to use, then investigate how models behave.</p>
            <nav className="experience-arc-links" aria-label="Experience chapters">
              <a href="#vihu-ai"><span>01</span> VIHU AI <small>2024—25</small></a>
              <a href="#sap-tech-solutions"><span>02</span> SAP Tech Solutions <small>2025</small></a>
              <a href="#adiona"><span>03</span> Adiona <small>2025</small></a>
              <a href="#macquarie-research"><span>04</span> Macquarie University <small>2026</small></a>
            </nav>
          </DetailSection>
        </div>
      </section>

      <section id="vihu-ai" className="detail-content detail-theme--white experience-role" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>VIHU AI</h2>
            <p className="detail-section-intro">A year-long mentorship that introduced machine-learning concepts through guided study, implementation, and evaluation.</p>
            <div className="experience-role-details">
              <dl className="experience-role-meta">
                <div><dt>Program</dt><dd>AI mentorship</dd></div>
                <div><dt>Period</dt><dd>Aug 2024 – Aug 2025</dd></div>
              </dl>
              <ol className="experience-role-flow" aria-label="Mentorship focus">
                <li><span>01</span><strong>Understand</strong><small>Machine-learning and deep-learning fundamentals</small></li>
                <li><span>02</span><strong>Apply</strong><small>Python, data preparation, and model development</small></li>
                <li><span>03</span><strong>Evaluate</strong><small>Compare results and document limitations</small></li>
              </ol>
              <a className="experience-role-link" href="./vihu-ai.html">Read the mentorship story <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="sap-tech-solutions" className="detail-content detail-theme--stone experience-role" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>SAP Tech Solutions</h2>
            <p className="detail-section-intro">A full-stack internship spanning interface work, backend concepts, and the quality practices that help software hold together.</p>
            <div className="experience-role-details">
              <dl className="experience-role-meta">
                <div><dt>Role</dt><dd>Full-Stack Developer Intern</dd></div>
                <div><dt>Period</dt><dd>May – Aug 2025</dd></div>
              </dl>
              <div className="experience-role-focus">
                <h3>Across the stack</h3>
                <p>Frontend components and responsive interfaces · APIs and server-side logic · testing, debugging, and documentation.</p>
              </div>
              <a className="experience-role-link" href="./sap-tech-solutions.html">Read the internship story <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
        </div>
      </section>

      <section id="adiona" className="detail-content detail-theme--deep-stone experience-role" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Adiona</h2>
            <p className="detail-section-intro">Frontend development for a transport-routing analytics platform, turning scenario data into comparisons people could inspect.</p>
            <div className="experience-role-details">
              <dl className="experience-role-meta">
                <div><dt>Role</dt><dd>Frontend Developer Intern</dd></div>
                <div><dt>Period</dt><dd>Aug – Dec 2025</dd></div>
                <div><dt>Program</dt><dd>NSW Skills for Net Zero</dd></div>
              </dl>
              <div className="experience-role-focus">
                <h3>Make comparisons clear</h3>
                <p>Vue.js dashboard components for comparing routing scenarios, including emissions and distance metrics, route details, and CSV export.</p>
              </div>
              <a className="experience-role-link" href="./adiona.html">Read the internship story <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
          <ol className="experience-role-flow experience-role-flow--wide" aria-label="Routing analysis workflow">
            <li><span>01</span><strong>Select</strong><small>Choose routing scenarios</small></li>
            <li><span>02</span><strong>Compare</strong><small>Review route and emissions data</small></li>
            <li><span>03</span><strong>Export</strong><small>Take the comparison into analysis</small></li>
          </ol>
          <p className="experience-illustration-note">Workflow illustration based on the described features; not a screenshot of the product.</p>
        </div>
      </section>

      <section id="macquarie-research" className="detail-content detail-theme--dark experience-role" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Macquarie University</h2>
            <p className="detail-section-intro">Research internship through MURI, evaluating deep-learning approaches for colorectal histopathological image classification.</p>
            <div className="experience-role-details">
              <dl className="experience-role-meta">
                <div><dt>Role</dt><dd>Research Intern · MURI</dd></div>
                <div><dt>Period</dt><dd>Aug – Nov 2026</dd></div>
              </dl>
              <div className="experience-role-focus">
                <h3>Question the result</h3>
                <p>Prepare and inspect the dataset, evaluate pretrained models, and communicate the findings with their limits through a research poster.</p>
              </div>
              <a className="experience-role-link" href="./macquarie-research.html">Read the research story <span aria-hidden="true">→</span></a>
            </div>
          </DetailSection>
          <figure className="experience-research-evidence">
            <img
              src="../images/muri-research-poster.png"
              alt="MURI poster presenting the research question, dataset, model evaluation, and limitations"
              width="5960"
              height="4210"
              loading="lazy"
            />
            <figcaption>Research evidence · Colorectal Histopathological Image Classification Using Deep Learning</figcaption>
          </figure>
        </div>
      </section>

      <section id="next-step" className="detail-content detail-theme--yellow" data-detail-nav="yellow">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Experience becomes useful when it ships.</h2>
            <p className="detail-section-intro">See how these interests take shape in the projects I build.</p>
            <div className="detail-cta">
              <a href="../projects/index.html" className="button button-primary">Explore selected projects</a>
              <a href="../index.html#contact" className="button button-secondary">Get in touch</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
