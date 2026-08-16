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
            A book discovery web application built to help users search and
            explore books through a simple, responsive interface.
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
            An AI-powered learning assistant that provides explanations,
            questions, real-life examples and quizzes for students.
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
            A student productivity application combining study planning,
            timetables, focused sessions, progress tracking and AI-assisted
            functionality.
          </p>

          <div className="project-actions">
            <Link to="/case-studies/studyflow">
              View Case Study →
            </Link>
          </div>
        </article>

        {/* DealZ */}
        <article className="project-card">
          <p className="project-number">04</p>

          <h2>DealZ</h2>

          <p>
            An AI-powered shopping concierge exploring natural-language
            product discovery, deal scoring, product comparisons and
            personalized shopping recommendations.
          </p>

          <div className="project-actions">
            <a
              href="https://github.com/MeghanaReddyG7/DealZ"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub →
            </a>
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

          <p className="project-label">Currently in progress</p>

          <div className="project-actions">
            <span>Building →</span>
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