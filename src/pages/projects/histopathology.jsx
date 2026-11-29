import DetailSection from '../../components/DetailSection.jsx'

export default function Page({ storyVisual }) {
  return (
    <main id="main" tabIndex="-1">

      <section className="detail-hero detail-theme--warm" data-detail-nav="light">
        <div className="container">
          <div className="detail-hero-content">
            <p className="detail-category">Machine Learning Research</p>
            <h1 className="detail-title">Colorectal Histopathology Classification</h1>
            <p className="detail-subtitle">Evaluating pretrained neural networks for histopathological image classification.</p>

            <div className="detail-meta">
              <div className="detail-meta-item">
                <span className="detail-meta-label">Context</span>
                <span className="detail-meta-value">Macquarie University MURI</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Technologies</span>
                <span className="detail-meta-value">Python · PyTorch · Computer Vision</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Year</span>
                <span className="detail-meta-value">2026</span>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-label">Supervisor</span>
                <span className="detail-meta-value">Dr Md Mamunur Rahaman</span>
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
            <h2>Research <span className="detail-heading-accent">Motivation</span></h2>
            <p className="detail-section-intro">Colorectal cancer is a significant public health challenge, and accurate histopathological diagnosis is essential for treatment planning. This research investigates whether deep learning models, particularly transfer learning approaches with pretrained neural networks, can support automated classification of histopathological images.</p>
            <p className="detail-copy-text">Rather than developing novel architectures, the focus was on rigorously evaluating existing state-of-the-art models on a real medical imaging dataset to understand their strengths, limitations, and practical applicability.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Dataset</h2>
            <p className="detail-section-intro">The research utilised the EBHI (European Breast and Histology) dataset, a comprehensive collection of histopathology images.</p>

            <div className="detail-features">
              <div className="detail-feature">
                <h3>5,532 Images</h3>
                <p>High-resolution digitised slides across the full dataset.</p>
              </div>
              <div className="detail-feature">
                <h3>5 Diagnostic Classes</h3>
                <p>Distinct pathological categories for classification.</p>
              </div>
              <div className="detail-feature">
                <h3>4 Magnifications</h3>
                <p>40x, 100x, 200x, 400x microscope levels for analysis.</p>
              </div>
            </div>
            <p className="detail-copy-text">Preparing this dataset required careful preprocessing, validation of image quality, and organisation for machine learning pipelines.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2><span className="detail-heading-accent">Methodology</span></h2>
            <p className="detail-section-intro">The research followed a systematic evaluation approach using transfer learning.</p>

            <ul className="detail-list">
              <li><strong>Dataset Preparation</strong> — Image validation, preprocessing, and train-test split</li>
              <li><strong>Transfer Learning</strong> — Leveraging pretrained models from ImageNet</li>
              <li><strong>Model Training</strong> — Fine-tuning models on the histopathology dataset</li>
              <li><strong>Evaluation</strong> — Comprehensive performance analysis and cross-validation</li>
              <li><strong>Analysis</strong> — Investigation of model strengths, weaknesses, and failure modes</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Models Evaluated</h2>
            <p className="detail-section-intro">Three modern neural network architectures were investigated, all pretrained on ImageNet and fine-tuned on histopathology data.</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>ResNet50</h3>
                <div className="detail-technologies">
                  <span>Residual Networks</span>
                  <span>Deep Architecture</span>
                  <span>Strong Generalisation</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>EfficientNet-B0</h3>
                <div className="detail-technologies">
                  <span>Efficient Scaling</span>
                  <span>Performance Focus</span>
                  <span>Parameter Optimal</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Vision Transformer</h3>
                <div className="detail-technologies">
                  <span>Transformer Paradigm</span>
                  <span>Self-Attention</span>
                  <span>Novel Approach</span>
                </div>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Evaluation Metrics</h2>
            <p className="detail-section-intro">Model performance was evaluated using multiple metrics to understand capabilities and limitations.</p>

            <div className="detail-challenges">
              <div className="detail-challenge">
                <h3>Classification Accuracy</h3>
                <p>Overall correctness across all diagnostic categories, measuring how often the model predicted the right class.</p>
              </div>
              <div className="detail-challenge">
                <h3>Macro F1-Score</h3>
                <p>Balance between precision and recall across all classes, ensuring fair evaluation of underrepresented categories.</p>
              </div>
              <div className="detail-challenge">
                <h3>Per-Class Analysis</h3>
                <p>Category-specific performance including confusion matrices and investigation of misclassifications.</p>
              </div>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Technology <span className="detail-heading-accent">Stack</span></h2>
            <p className="detail-section-intro">Research implementation using industry-standard Python ML/AI libraries.</p>

            <div className="detail-tech-grid">
              <div className="detail-tech-block">
                <h3>Core ML</h3>
                <div className="detail-technologies">
                  <span>Python</span>
                  <span>PyTorch</span>
                  <span>scikit-learn</span>
                </div>
              </div>
              <div className="detail-tech-block">
                <h3>Data & Visualisation</h3>
                <div className="detail-technologies">
                  <span>NumPy</span>
                  <span>Matplotlib</span>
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


      <section className="detail-content detail-theme--white" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research Presentation</h2>
            <p className="detail-section-intro">Presenting the Colorectal Histopathology research at Macquarie University, discussing findings and deep learning applications in medical imaging.</p>

            <div className="detail-gallery">
              <figure className="detail-image-figure">
                <img src="../images/mq-presentation-1.png" width="1254" height="1254" alt="Presenting Colorectal Histopathology research at Macquarie University, showing research poster and discussing deep learning findings" className="detail-image" loading="lazy" />
                <figcaption>Discussing research findings and Transfer Learning approaches for histopathological image classification</figcaption>
              </figure>
              <figure className="detail-image-figure">
                <img src="../images/mq-presentation-3.png" width="1448" height="1086" alt="Engaging with colleagues during the Macquarie University research presentation" className="detail-image" loading="lazy" />
                <figcaption>Engaging with researchers and discussing the practical applications of the research</figcaption>
              </figure>
            </div>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research Poster</h2>
            <p className="detail-section-intro">The final MURI research poster summarises the methodology, experimental findings, robustness analysis and key limitations.</p>

            <figure className="detail-visual">
              <img src="../images/muri-research-poster.png" width="5960" height="4210" alt="MURI research poster for Colorectal Histopathological Image Classification Using Deep Learning" className="detail-visual-image" loading="lazy" />
              <figcaption className="detail-caption">MURI Research 2026 — Colorectal Histopathological Image Classification Using Deep Learning</figcaption>
            </figure>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-theme--ivory" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Research Contributions</h2>
            <p className="detail-copy-text">This work contributes to understanding:</p>

            <ul className="detail-list">
              <li>The effectiveness of transfer learning on medical imaging tasks</li>
              <li>Comparative performance of different neural network architectures on histopathology</li>
              <li>Challenges in automated histopathological diagnosis and where models struggle</li>
              <li>The importance of rigorous evaluation in medical AI applications</li>
              <li>Best practices for evaluating deep learning models on domain-specific data</li>
            </ul>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-disclaimer detail-theme--deep-stone" data-detail-nav="light">
        <div className="container">
          <DetailSection className="detail-section">
            <h2>Important Disclaimer</h2>
            <p className="detail-copy-text">This research is exploratory and educational. The models developed are research prototypes, not clinically validated diagnostic tools. Any medical application would require extensive additional validation, regulatory approval, and clinical testing before deployment. Research of this nature requires careful ethical consideration and collaboration with medical professionals.</p>
          </DetailSection>
        </div>
      </section>


      <section className="detail-content detail-content--actions detail-theme--dark" data-detail-nav="dark">
        <div className="container">
          <DetailSection className="detail-section">
            <div className="detail-cta">
              <a href="../experience/macquarie-research.html" className="button button-primary">View Research Experience</a>
            </div>
          </DetailSection>
        </div>
      </section>
    </main>
  )
}
