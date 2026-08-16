import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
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

      <main>
        <section className="hero">
          <p className="eyebrow">Developer Portfolio</p>

          <h1>
            I build practical, user-focused
            <span>web products.</span>
          </h1>

          <p className="hero-text">
            I turn ideas into working experiences through web development,
            APIs, and AI-assisted development.
          </p>

          <Link to="/projects" className="primary-button">
            View My Work
          </Link>
        </section>

        <section className="section">
          <p className="eyebrow">Selected Work</p>

          <h2>Projects I’ve built</h2>

          <div className="project-grid">
            <article className="project-card featured">
              <p className="project-number">01</p>

              <h3>BookVerse</h3>

              <p>
                A practical web application focused on discovering and
                exploring books.
              </p>

              <Link to="/case-studies/bookverse">
                View Case Study →
              </Link>
            </article>

            <article className="project-card">
              <p className="project-number">02</p>

              <h3>AI Study Buddy</h3>

              <p>
                A student-focused project exploring useful AI-powered
                experiences.
              </p>

              <Link to="/case-studies/ai-study-buddy">
                View Case Study →
              </Link>
            </article>

            <article className="project-card">
              <p className="project-number">03</p>

              <h3>StudyFlow</h3>

              <p>
                A productivity-focused project designed around student
                workflows.
              </p>

              <Link to="/case-studies/studyflow">
                View Case Study →
              </Link>
            </article>

            <article className="project-card">
              <p className="project-number">04</p>

              <h3>Dealz</h3>

              <p>
                A practical application exploring deals and product
                discovery.
              </p>

              <Link to="/projects">
                View Project →
              </Link>
            </article>

            <article className="project-card">
              <p className="project-number">05</p>

              <h3>College Core</h3>

              <p>
                A project built around the needs of a specific student user
                group.
              </p>

              <Link to="/projects">
                View Project →
              </Link>
            </article>
          </div>
        </section>

        <section className="section about-section">
          <p className="eyebrow">About</p>

          <h2>I can build.</h2>

          <p className="about-text">
            I can turn ideas into practical products. I am building my skills
            through real projects, internship work, and continuous learning.
          </p>

          <Link to="/about" className="secondary-link">
            About Me →
          </Link>
        </section>

        <section className="section contact-section">
          <p className="eyebrow">Let’s connect</p>

          <h2>Have an idea or want to connect?</h2>

          <Link to="/contact" className="primary-button">
            Get In Touch
          </Link>
        </section>
      </main>

      <footer>
        <p>© 2026 Meghana Reddy</p>
      </footer>
    </>
  )
}

export default Home