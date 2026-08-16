import { Link } from 'react-router-dom'

function About() {
  return (
    <main className="about-page">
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
        <p className="eyebrow">About Me</p>

        <h1>I'm building, learning and shipping.</h1>

        <p>
          I'm a developer focused on turning ideas into practical web
          experiences while continuously improving my technical skills.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">My Journey</p>

        <h2>Learning by building.</h2>

        <p className="about-text">
          My development journey has been centered around learning modern web
          technologies and applying them through real projects rather than
          only studying theory.
        </p>

        <p className="about-text">
          I've worked on projects across web development, AI-assisted
          development and student-focused products.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">What I Build</p>

        <div className="case-study-grid">
          <article>
            <h3>Web Applications</h3>
            <p>
              Interactive applications built around practical user needs.
            </p>
          </article>

          <article>
            <h3>AI-Powered Products</h3>
            <p>
              Exploring ways AI can become part of useful product experiences.
            </p>
          </article>

          <article>
            <h3>Student Tools</h3>
            <p>
              Products and experiments focused on making student workflows
              more useful and organized.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Skills</p>

        <h2>Tools I work with.</h2>

        <div className="skills-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>TypeScript</span>
          <span>React</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>APIs</span>
          <span>AI-assisted development</span>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Selected Work</p>

        <h2>See what I've built.</h2>

        <p className="about-text">
          Explore the projects and case studies to see how I approach ideas,
          implementation and learning through practical work.
        </p>

        <Link to="/projects" className="primary-button">
          View Projects →
        </Link>
      </section>

      <footer>
        <p>© 2026 Meghana Reddy</p>
      </footer>
    </main>
  )
}

export default About