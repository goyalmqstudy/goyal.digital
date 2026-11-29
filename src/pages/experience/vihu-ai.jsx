import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Mentorship Program</p>
            <h1 className="detail-title">VIHU AI</h1>
            <p className="detail-subtitle">Learning machine-learning and artificial-intelligence concepts through guided mentorship.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Program</span>
                <span className="detail-meta-value">AI Mentorship</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Period</span>
                <span className="detail-meta-value">Aug 2024 – Aug 2025</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Focus</span>
                <span className="detail-meta-value">Machine Learning</span>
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
            <h2>Mentorship <span className="detail-heading-accent">Overview</span></h2>
            <p className="detail-section-intro">The VIHU AI mentorship program provided structured guidance in machine learning and artificial intelligence applications. Through this program, I gained exposure to practical AI methodologies, best practices, and insights from experienced professionals in the field.</p>
            <p className="detail-copy-text">This mentorship complemented my formal education and self-directed learning, providing real-world perspective on how AI and machine learning are applied in professional settings.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Learning Areas</h2>
            <p className="detail-section-intro">During the mentorship, I focused on key areas of machine learning and AI.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Fundamentals</h3>
                <p>Machine learning algorithms, theory, and deep learning architectures.</p>
              </div>
              <div className="detail-feature">
                <h3>Implementation</h3>
                <p>Practical work with Python libraries, dataset preparation, and model development.</p>
              </div>
              <div className="detail-feature">
                <h3>Professional Practice</h3>
                <p>Model evaluation, documentation, communication, and best practices.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-section-intro">Practical experience with industry-standard machine learning tools and frameworks.</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>ML Frameworks</h3>
                <div className="detail-technologies">
                  <span>TensorFlow</span>
                  <span>PyTorch</span>
                  <span>scikit-learn</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Data Tools</h3>
                <div className="detail-technologies">
                  <span>Python</span>
                  <span>NumPy</span>
                  <span>Pandas</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Development</h3>
                <div className="detail-technologies">
                  <span>Jupyter Notebook</span>
                  <span>Git</span>
                  <span>CUDA/GPU</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Key Principles</h2>
            <p className="detail-copy-text">The mentorship reinforced important principles about effective AI and machine learning work:</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Practical Application</h3>
                <p>Translating theoretical knowledge into working solutions that solve real problems and deliver measurable value.</p>
              </div>
              <div className="detail-challenge">
                <h3>Rigorous Evaluation</h3>
                <p>Proper model evaluation, avoiding common pitfalls, and understanding limitations of AI systems.</p>
              </div>
              <div className="detail-challenge">
                <h3>Ethical AI</h3>
                <p>Understanding the broader implications and responsibilities that come with developing AI systems.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Integration with Projects</h2>
            <p className="detail-section-intro">The insights gained from VIHU AI mentorship directly informed my research and project work.</p>

            <ul className="detail-list">
              <li><strong><a href="../projects/histopathology.html">Histopathology Research Project</a></strong> — Application of deep learning to medical imaging classification</li>
              <li><strong><a href="./macquarie-research.html">Macquarie Research Internship</a></strong> — Model evaluation and transfer learning methodologies</li>
              <li><strong>Ongoing AI Exploration</strong> — Applying concepts to various problem domains and use cases</li>
            </ul>
            <p className="detail-copy-text">This combination of mentorship guidance and hands-on project experience created a comprehensive learning foundation in AI and machine learning.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-content--actions detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <div className="detail-actions">
              <a href="../projects/histopathology.html" className="button button-primary">View Histopathology Project</a>
              <a href="./macquarie-research.html" className="button button-secondary">View Macquarie Experience</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
