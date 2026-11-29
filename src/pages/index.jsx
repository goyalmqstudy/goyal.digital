export default function Page() {
  return (
    <main id="main" tabIndex="-1">
      <section className="scene scene--hero" id="home" data-nav-theme="dark" tabIndex="-1">
        <div className="hero container">
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true"></span>Full-Stack Software Developer</p>
            <h1>I build software that makes complex things <span className="heading-accent">feel simple.</span></h1>
            <p className="hero-intro">I’m Lakshya Goyal, a Sydney-based developer working across full-stack products, applied AI, and user-focused interface design.</p>
            <p className="disciplines">Full-Stack Development <span>·</span> AI &amp; Machine Learning <span>·</span> UI/UX</p>
            <div className="actions">
              <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-showcase">
            <div className="hero-showcase-topbar" aria-hidden="true">
              <span className="hero-showcase-mark"><i></i><i></i><i></i></span>
              <span>STUDYMATCH / PRODUCT FLOW</span>
              <span>01</span>
            </div>
            <div className="hero-showcase-screen hero-showcase-workflow" role="img" aria-label="A conceptual StudyMatch flow from shared units to available study time to a study connection">
              <p>Find the right study connection.</p>
              <div className="hero-showcase-workflow-steps" aria-hidden="true">
                <span>Shared units</span>
                <span>Available time</span>
                <span>Study together</span>
              </div>
            </div>
            <figcaption className="hero-showcase-caption">
              <span><strong>StudyMatch</strong> — built around shared courses and availability.</span>
              <a href="./projects/studymatch.html">Explore the project <span aria-hidden="true">↗</span></a>
            </figcaption>
          </figure>
          <p className="location-label">Sydney, Australia</p>
        </div>
      </section>

      <section className="section scene scene--about scene--stacking about" id="about" tabIndex="-1">
        <div className="container about-grid">
          <header className="section-heading">
            <p className="section-number">01 / About</p>
            <h2>Build for the<br /><span className="heading-accent">person using it.</span></h2>
          </header>
          <div className="about-copy">
            <p className="about-lead">I start by understanding the people, constraints and purpose behind each product.</p>
            <p>My work spans modern web development, applied AI and user-focused interface design. I’m currently completing a Bachelor of Information Technology in Sydney, while continuing to turn ideas into practical, well-crafted products.</p>
            <p>I care about clean implementation, careful detail and technology that works for the people using it.</p>
          </div>
        </div>
      </section>

      <section className="section scene scene--expertise scene--layered scene--stacking expertise" id="expertise" data-nav-theme="dark" tabIndex="-1">
        <div className="container">
          <header className="section-heading heading-wide">
            <p className="section-number">02 / Expertise</p>
            <h2>From the interface<br /><span className="heading-accent">to the system.</span></h2>
            <p className="heading-note">Three complementary areas, brought together to build complete digital experiences.</p>
          </header>

          <div className="expertise-grid">
            <article className="expertise-primary">
              <p className="card-index">01</p>
              <h3>Full-Stack Software Development</h3>
              <p>Responsive applications and dependable systems, designed and developed end to end.</p>
              <ul className="technology-list" aria-label="Full-stack technologies">
                <li>HTML</li><li>CSS</li><li>JavaScript</li><li>React</li><li>Vue.js</li><li>Node.js</li><li>Express.js</li><li>Python</li><li>Java</li><li>MongoDB</li><li>SQL</li><li>Firebase</li>
              </ul>
            </article>
            <article>
              <p className="card-index">02</p>
              <h3>AI &amp; Machine Learning</h3>
              <p>Applied computer vision and model research, with a focus on practical evaluation.</p>
              <ul className="technology-list" aria-label="AI and machine learning technologies">
                <li>Python</li><li>PyTorch</li><li>Computer Vision</li><li>Deep Learning</li><li>Transfer Learning</li>
              </ul>
            </article>
            <article>
              <p className="card-index">03</p>
              <h3>UI/UX Design</h3>
              <p>Clear, accessible interfaces shaped around real needs and natural interactions.</p>
              <ul className="technology-list" aria-label="UI and UX technologies">
                <li>Responsive Design</li><li>User Interfaces</li><li>Usability</li><li>Components</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section scene scene--experience scene--transition scene--stacking experience" id="experience" data-nav-theme="yellow" tabIndex="-1">
        <div className="container">
          <header className="section-heading">
            <p className="section-number">03 / Experience</p>
            <h2>Learned through<br /><span className="heading-accent">real collaboration.</span></h2>
          </header>

          <div className="experience-overview-link">
            <a href="./experience/index.html">Explore all experience <span aria-hidden="true">→</span></a>
          </div>
          <div className="timeline">
            <article>
              <time dateTime="2026">2026</time>
              <div><h3>Research Intern</h3><p>Macquarie University</p></div>
              <div className="timeline-summary">
                <p>Computer vision research and deep learning model evaluation.</p>
                <a href="./experience/macquarie-research.html">View experience <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article>
              <time dateTime="2025">2025</time>
              <div><h3>Frontend Developer Intern</h3><p>Adiona</p></div>
              <div className="timeline-summary">
                <p>Dashboard development, data visualisation and interface improvements.</p>
                <a href="./experience/adiona.html">View experience <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article>
              <time dateTime="2025">2025</time>
              <div><h3>AI Mentorship</h3><p>VIHU AI</p></div>
              <div className="timeline-summary">
                <p>Applied learning across artificial intelligence concepts and practical development.</p>
                <a href="./experience/vihu-ai.html">View experience <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article>
              <time dateTime="2025">2025</time>
              <div><h3>Full-Stack Developer Intern</h3><p>SAP Tech Solutions</p></div>
              <div className="timeline-summary">
                <p>Frontend, backend and collaborative software development.</p>
                <a href="./experience/sap-tech-solutions.html">View experience <span aria-hidden="true">→</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section scene scene--projects scene--transition scene--stacking projects" id="projects" tabIndex="-1">
        <div className="container">
          <header className="section-heading heading-wide">
            <p className="section-number">04 / Projects</p>
            <h2>Ideas, made<br /><span className="heading-accent">useful.</span></h2>
          </header>

          <div className="project-overview-link">
            <a href="./projects/index.html">Explore all project stories <span aria-hidden="true">→</span></a>
          </div>
          <div className="project-list">
            <article className="project-feature">
              <div className="project-info">
                <p className="project-category">Full-Stack Web Application</p>
                <h3><a href="./projects/studymatch.html">StudyMatch</a></h3>
                <p>A student matching platform built around shared units and availability.</p>
                <p className="project-stack">React · Node.js · MongoDB</p>
                <div className="project-links">
                  <a href="./projects/studymatch.html">View project details <span aria-hidden="true">→</span></a>
                  <a href="https://studymatch-lrjk.onrender.com/" target="_blank" rel="noreferrer">View live project <span aria-hidden="true">↗</span></a>
                </div>
              </div>
              <div className="project-visual visual-studymatch" role="img" aria-label="StudyMatch project visual">
                <div className="browser-frame">
                  <div className="browser-bar"><i></i><i></i><i></i></div>
                  <div className="app-shell">
                    <div className="app-sidebar"><strong>StudyMatch</strong><span></span><span></span><span></span></div>
                    <div className="app-main"><p>Find your study match</p><div className="app-cards"><i></i><i></i><i></i></div></div>
                  </div>
                </div>
              </div>
            </article>

            <article className="project-feature project-reversed">
              <div className="project-info">
                <p className="project-category">Machine Learning Research</p>
                <h3><a href="./projects/histopathology.html">Colorectal Histopathology Classification</a></h3>
                <p>Deep learning research focused on image classification for colorectal histopathology.</p>
                <p className="project-stack">Python · PyTorch · Computer Vision</p>
                <div className="project-links">
                  <a href="./projects/histopathology.html">View research details <span aria-hidden="true">→</span></a>
                </div>
              </div>
              <div className="project-visual visual-research" role="img" aria-label="Machine learning research project visual">
                <div className="research-panel">
                  <p>Histopathology Analysis</p>
                  <div className="sample-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div>
                </div>
              </div>
            </article>

            <article className="project-feature">
              <div className="project-info">
                <p className="project-category">Macquarie University · Industry Project</p>
                <h3><a href="./projects/pace-admin-dashboard.html">COMP3850 — PACE: Computing Industry Project</a></h3>
                <p>A real-world computing industry project completed through Macquarie University’s PACE program.</p>
                <p className="project-stack">Industry Collaboration · Software Development · Team Project</p>
                <div className="project-links">
                  <a href="./projects/pace-admin-dashboard.html">View project details <span aria-hidden="true">→</span></a>
                </div>
              </div>
              <div className="project-visual visual-balance" role="img" aria-label="COMP3850 PACE project visual">
                <div className="balance-panel">
                  <p>COMP3850 — PACE</p>
                  <div className="balance-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                </div>
              </div>
            </article>

            <article className="project-feature project-reversed">
              <div className="project-info">
                <p className="project-category">Analytics Dashboard</p>
                <h3><a href="./projects/adiona-dashboard.html">Adiona Routing Optimisation Dashboard</a></h3>
                <p>Analytics dashboard for transport routing optimisation with multi-scenario comparison and visualisation.</p>
                <p className="project-stack">Vue.js · Data Visualisation · Analytics</p>
                <div className="project-links">
                  <a href="./projects/adiona-dashboard.html">View project details <span aria-hidden="true">→</span></a>
                </div>
              </div>
              <div className="project-visual visual-adiona" role="img" aria-label="Adiona routing dashboard visual">
                <div className="adiona-panel">
                  <p>Routing Analytics</p>
                  <div className="analytics-chart"><i></i><i></i><i></i><i></i><i></i></div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section scene scene--education scene--stacking education" id="education" tabIndex="-1">
        <div className="container">
          <header className="section-heading">
            <p className="section-number">05 / Education</p>
            <h2>Curiosity, made<br /><span className="heading-accent">practical.</span></h2>
          </header>

          <div className="education-list">
            <article>
              <span className="education-date">2025–2027 · Expected</span>
              <div><h3>Bachelor of Information Technology</h3><p>Macquarie University</p></div>
              <p>Major: Web and App Development</p>
            </article>
            <article>
              <time dateTime="2024">2024</time>
              <div><h3>Diploma of Information Technology</h3><p>TAFE NSW</p></div>
              <p>Web development and information technology</p>
            </article>
            <article>
              <time dateTime="2024">2024</time>
              <div><h3>Certificate IV in Information Technology</h3><p>TAFE NSW</p></div>
              <p>Information technology fundamentals</p>
            </article>
            <article>
              <time dateTime="2023">2023</time>
              <div><h3>Certificate III in Information Technology</h3><p>TAFE NSW</p></div>
              <p>Foundational technical skills</p>
            </article>
          </div>
        </div>
      </section>

      <section className="scene scene--contact scene--stacking contact" id="contact" data-nav-theme="dark" tabIndex="-1">
        <div className="container contact-inner">
          <p className="section-number">06 / Contact</p>
          <h2>Let’s build <span className="heading-accent">something meaningful.</span></h2>
          <p>I’m open to software development opportunities and thoughtful collaborations.</p>
          <a className="button contact-button" href="mailto:lakshya.goyal@students.mq.edu.au">Start a conversation <span aria-hidden="true">↗</span></a>
          <a className="contact-email" href="mailto:lakshya.goyal@students.mq.edu.au">lakshya.goyal@students.mq.edu.au</a>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/lakshya-goyal-7a4155360/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/goyalmqstudy" target="_blank" rel="noreferrer">GitHub ↗</a>
            <span>Résumé — available on request</span>
          </div>
        </div>
      </section>
    </main>
  )
}
