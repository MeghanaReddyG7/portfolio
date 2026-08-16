import { Link } from 'react-router-dom'

function Projects() {
  return (
    <main className="projects-page">
      <header className="site-header">
        <Link to="/" className="logo">
          MR
        </Link>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <section className="page-intro">
        <p className="eyebrow">My Work</p>

        <h1>Projects I’ve built.</h1>

        <p>
          A collection of practical, student-focused and AI-powered projects
          built while learning and developing my skills.
        </p>
      </section>

      <section className="projects-list">

        {/* BookVerse */}
        <article className="project-card project-featured">
          <p className="project-number">01</p>

          <h2>BookVerse</h2>

          <p className="project-label">Lead Project</p>

          <p>
            A complete web application with a clear use case and strong
            evidence of practical development work.
          </p>

          <div className="project-actions">
            <Link to="/case-studies/bookverse">
              View Case Study →
            </Link>
          </div>
        </article>

        {/* AI Study Buddy */}
        <article className="project-card">
          <p className="project-number">02</p>

          <h2>AI Study Buddy</h2>

          <p>
            A student-focused project exploring how AI can be used to build
            useful learning experiences.
          </p>

          <div className="project-actions">
            <Link to="/case-studies/ai-study-buddy">
              View Case Study →
            </Link>
          </div>
        </article>

        {/* StudyFlow */}
        <article className="project-card">
          <p className="project-number">03</p>

          <h2>StudyFlow</h2>

          <p>
            A student and productivity-focused project designed around turning
            an idea into a functional product.
          </p>

          <div className="project-actions">
            <Link to="/case-studies/studyflow">
              View Case Study →
            </Link>
          </div>
        </article>

        {/* Dealz */}
        <article className="project-card">
          <p className="project-number">04</p>

          <h2>Dealz</h2>

          <p>
            A practical application idea exploring deals and product
            discovery.
          </p>

          <div className="project-actions">
            <Link to="/projects">
              View Project →
            </Link>
          </div>
        </article>

        {/* College Core */}
        <article className="project-card">
          <p className="project-number">05</p>

          <h2>College Core</h2>

          <p>
            A project focused on building around the needs of a specific
            student user group.
          </p>

          <div className="project-actions">
            <Link to="/projects">
              View Project →
            </Link>
          </div>
        </article>

      </section>

      <section className="section contact-section">
        <p className="eyebrow">Next</p>

        <h2>Want to see how I build?</h2>

        <p>
          Explore the case studies to see the problems, goals, approaches and
          results behind selected projects.
        </p>

        <Link to="/case-studies/bookverse" className="primary-button">
          Start with BookVerse →
        </Link>
      </section>

      <footer>
        <p>© 2026 Meghana Reddy</p>
      </footer>
    </main>
  )
}

export default Projects