import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Research Internship</p>
            <h1 className="detail-title">Macquarie University</h1>
            <p className="detail-subtitle">Evaluating deep-learning models for computer-vision research.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">Research Intern</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Program</span>
                <span className="detail-meta-value">MURI</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Period</span>
                <span className="detail-meta-value">Aug – Nov 2026</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Supervisor</span>
                <span className="detail-meta-value">Dr Md Mamunur Rahaman</span>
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
            <h2>Research <span className="detail-heading-accent">Focus</span></h2>
            <p className="detail-section-intro">During my MURI internship at Macquarie University, I contributed to research investigating the application of pretrained neural networks for colorectal histopathological image classification.</p>
            <p className="detail-copy-text">The work combined computer vision, transfer learning, and rigorous model evaluation methodologies, providing practical insights into research methodology, deep learning applications, and the evaluation of machine learning models in a structured academic environment.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Dataset and Preparation</h2>
            <p className="detail-section-intro">The research utilised the EBHI (European Breast and Histology) dataset, containing 5,532 histopathology images across five diagnostic categories and four microscope magnifications.</p>

            <p className="detail-copy-text"><strong>Key responsibilities included:</strong></p>
            <ul className="detail-list">
              <li>Dataset exploration and analysis</li>
              <li>Image validation and quality checks</li>
              <li>Data organisation for machine learning pipelines</li>
              <li>Implementation of preprocessing workflows</li>
              <li>Development of Python-based data handling scripts</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research <span className="detail-heading-accent">Methodology</span></h2>
            <p className="detail-section-intro">The research followed rigorous evaluation practices to ensure reproducibility and reliability, including proper train-validation-test splits, standardised metrics, and careful documentation.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>Model Evaluation</h3>
                <p>Systematic evaluation of pretrained architectures using standardised metrics and comprehensive documentation.</p>
              </div>
              <div className="detail-feature">
                <h3>Visualisation & Analysis</h3>
                <p>Generation of confusion matrices, training curves, and performance visualisations.</p>
              </div>
              <div className="detail-feature">
                <h3>Reproducibility</h3>
                <p>Transparent reporting of hyperparameters, configurations, and both successes and limitations.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Deep Learning Models</h2>
            <p className="detail-section-intro">Multiple pretrained neural network architectures were evaluated, leveraging transfer learning to maximise performance with the available dataset.</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>ResNet50</h3>
                <div className="detail-technologies">
                  <span>Residual Networks</span>
                  <span>Strong Generalisation</span>
                  <span>Well-Established</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>EfficientNet-B0</h3>
                <div className="detail-technologies">
                  <span>Efficient Scaling</span>
                  <span>Optimised Performance</span>
                  <span>Parameter Efficiency</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Vision Transformer</h3>
                <div className="detail-technologies">
                  <span>Transformer Paradigm</span>
                  <span>Attention Mechanisms</span>
                  <span>Novel Approach</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-copy-text">All work was conducted using industry-standard Python ML/AI libraries enabling iterative development and transparent documentation:</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>ML Frameworks</h3>
                <div className="detail-technologies">
                  <span>PyTorch</span>
                  <span>scikit-learn</span>
                  <span>Transfer Learning</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Data & Visualisation</h3>
                <div className="detail-technologies">
                  <span>Jupyter Notebook</span>
                  <span>NumPy</span>
                  <span>Matplotlib</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Development Tools</h3>
                <div className="detail-technologies">
                  <span>Python</span>
                  <span>Git</span>
                  <span>CUDA/GPU</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--white" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research in Action</h2>
            <p className="detail-section-intro">Presenting Colorectal Histopathology research findings at Macquarie University, demonstrating deep learning applications in medical imaging and engaging with the research community.</p>

            <div className="detail-gallery">
              <figure className="detail-image-figure">
                <img src="../images/mq-presentation-1.png" width="1254" height="1254" alt="Presenting research findings on deep learning for histopathology at Macquarie University, showing the research poster" className="detail-image" loading="lazy" />
                <figcaption>Presenting Transfer Learning approaches and model evaluation methodology to researchers at Macquarie University</figcaption>
              </figure>
              <figure className="detail-image-figure">
                <img src="../images/mq-presentation-3.png" width="1448" height="1086" alt="Engaging with colleagues during research presentation, discussing deep learning models and medical imaging applications" className="detail-image" loading="lazy" />
                <figcaption>Collaborating with colleagues on research insights and demonstrating practical deep learning implementations</figcaption>
              </figure>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research Poster</h2>
            <p className="detail-section-intro">The final MURI poster presents the project question, dataset, experimental process, model findings and practical limitations.</p>

            <figure className="detail-visual">
              <img src="../images/muri-research-poster.png" width="5960" height="4210" alt="MURI research poster presented at Macquarie University" className="detail-visual-image" loading="lazy" />
              <figcaption className="detail-caption">MURI Research 2026 — Colorectal Histopathological Image Classification Using Deep Learning</figcaption>
            </figure>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Professional Development</h2>
            <p className="detail-copy-text">This internship developed both technical and professional research skills:</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Deep Learning & Transfer Learning</h3>
                <p>Practical experience with PyTorch implementation, transfer learning methodologies, and model fine-tuning on domain-specific data.</p>
              </div>
              <div className="detail-challenge">
                <h3>Research Rigor</h3>
                <p>Scientific documentation, reproducible research practices, standardised evaluation metrics, and transparent reporting of results.</p>
              </div>
              <div className="detail-challenge">
                <h3>Communication & Collaboration</h3>
                <p>Technical writing, research communication, working with academic supervisors, and collaborating on peer-reviewed outcomes.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-content--actions detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <div className="detail-cta">
              <a href="../projects/histopathology.html" className="button button-primary">View Research Project</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
