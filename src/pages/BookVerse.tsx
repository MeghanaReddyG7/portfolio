import { Link } from 'react-router-dom'

import bookverseHome from '../assets/projects/bookverse/bookverse-home.png'
import bookverseLogin from '../assets/projects/bookverse/bookverse-login.png'
import bookverseSignup from '../assets/projects/bookverse/bookverse-signup.png'
import bookverseFavorites from '../assets/projects/bookverse/bookverse-fav.png'

function BookVerse() {
  return (
    <main className="case-study-page">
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

      <section className="case-study-hero">
        <p className="eyebrow">Case Study 01</p>

        <h1>BookVerse</h1>

        <p className="case-study-lead">
          A React-based book discovery application for searching books,
          exploring book information, and managing personal favorites.
        </p>

        <div className="project-meta">
          <div>
            <span>Role</span>
            <strong>Developer</strong>
          </div>

          <div>
            <span>Type</span>
            <strong>Web Application</strong>
          </div>

          <div>
            <span>Stack</span>
            <strong>React + Firebase</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Overview</p>

        <h2>A practical book discovery experience.</h2>

        <p className="about-text">
          BookVerse lets users search for books by title, author, or keyword,
          browse results, authenticate with an account, and maintain a
          personal collection of favorite books.
        </p>

        <p className="about-text">
          I built the application incrementally, starting with the React
          application and search experience, then adding authentication,
          persistent favorites, routing, and interface improvements.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">The Experience</p>

        <h2>From search to saved books.</h2>

        <div className="case-study-grid">
          <article>
            <h3>Search</h3>
            <p>
              Users can search for books using titles, authors, or keywords
              through the Google Books API.
            </p>
          </article>

          <article>
            <h3>Authentication</h3>
            <p>
              Firebase Authentication provides login, signup, logout, and
              authentication state handling.
            </p>
          </article>

          <article>
            <h3>Favorites</h3>
            <p>
              Users can add and remove books from Favorites, with their
              collection stored per user.
            </p>
          </article>

          <article>
            <h3>Responsive UI</h3>
            <p>
              The application uses responsive book cards and includes loading,
              empty, and error states.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Screens</p>

        <h2>The actual product.</h2>

        <div className="project-gallery">
          <figure>
            <img src={bookverseHome} alt="BookVerse home page with book search" />
            <figcaption>Home and book search</figcaption>
          </figure>

          <figure>
            <img src={bookverseLogin} alt="BookVerse login page" />
            <figcaption>Login</figcaption>
          </figure>

          <figure>
            <img src={bookverseSignup} alt="BookVerse signup page" />
            <figcaption>Signup</figcaption>
          </figure>

          <figure>
            <img
              src={bookverseFavorites}
              alt="BookVerse favorites page showing saved books"
            />
            <figcaption>Favorites</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">How I Built It</p>

        <h2>Built in stages.</h2>

        <ol className="process-list">
          <li>
            <strong>1. Project setup</strong>
            <span>Started with Vite and React and organized the application structure.</span>
          </li>

          <li>
            <strong>2. Book search</strong>
            <span>Connected the Google Books API and implemented book searching.</span>
          </li>

          <li>
            <strong>3. Book display</strong>
            <span>Created reusable book cards for covers, titles, authors, years, and actions.</span>
          </li>

          <li>
            <strong>4. Firebase integration</strong>
            <span>Connected Firebase Authentication and Realtime Database using environment variables.</span>
          </li>

          <li>
            <strong>5. Authentication</strong>
            <span>Added login, signup, logout, authentication state, and navigation.</span>
          </li>

          <li>
            <strong>6. Favorites</strong>
            <span>Added user-specific persistent favorites using Firebase Realtime Database.</span>
          </li>

          <li>
            <strong>7. UI improvements</strong>
            <span>Improved the hero section, search interface, cards, spacing, and responsive layout.</span>
          </li>

          <li>
            <strong>8. Final states</strong>
            <span>Added loading, empty, and error states and refined favorite interactions.</span>
          </li>
        </ol>
      </section>

      <section className="section">
        <p className="eyebrow">What I Learned</p>

        <h2>More than just a UI.</h2>

        <div className="case-study-grid">
          <article>
            <h3>Working with APIs</h3>
            <p>
              I learned how a React application can retrieve and display
              external book data through an API.
            </p>
          </article>

          <article>
            <h3>Authentication</h3>
            <p>
              I worked with Firebase Authentication to handle user accounts
              and authentication state.
            </p>
          </article>

          <article>
            <h3>Persistent data</h3>
            <p>
              I learned how user-specific favorite data can be stored and
              retrieved using Firebase Realtime Database.
            </p>
          </article>

          <article>
            <h3>Incremental development</h3>
            <p>
              Building the application feature by feature made it easier to
              test and improve each part of the product.
            </p>
          </article>
        </div>
      </section>

      <section className="section case-study-footer">
        <p className="eyebrow">Project</p>

        <h2>Explore the source.</h2>

        <p className="about-text">
          The complete project source is available on GitHub.
        </p>

        <a
          href="https://github.com/MeghanaReddyG7/BookVerse"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          View BookVerse on GitHub ↗
        </a>
      </section>

      <footer>
        <p>© 2026 Meghana Reddy</p>
      </footer>
    </main>
  )
}

export default BookVerse