import { Link } from 'react-router-dom'

function Contact() {
  return (
    <main className="contact-page">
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
        <p className="eyebrow">Contact</p>

        <h1>Let's connect.</h1>

        <p>
          Interested in my work, have an opportunity, or simply want to get
          in touch?
        </p>
      </section>

      <section className="section contact-content">
        <div>
          <p className="eyebrow">Get In Touch</p>

          <h2>I'd love to hear from you.</h2>

          <p className="about-text">
            The easiest way to reach me is through email or my professional
            profiles.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="primary-button"
          >
            Email Me →
          </a>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/MeghanaReddyG7"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Meghana Reddy</p>
      </footer>
    </main>
  )
}

export default Contact