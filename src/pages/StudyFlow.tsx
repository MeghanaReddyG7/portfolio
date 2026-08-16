import studyflowHome from "../assets/projects/studyflow/studyflow-home.png";
import studyflowDashboard from "../assets/projects/studyflow/studyflow-dashboard.png";
import studyflowTimetable from "../assets/projects/studyflow/studyflow-timetable.png";
import studyflowTimer from "../assets/projects/studyflow/studyflow-timer.png";
import studyflowSettings from "../assets/projects/studyflow/studyflow-settings.png";
import studyflowLearnings from "../assets/projects/studyflow/studyflow-learning.png";
import studyflowAI from "../assets/projects/studyflow/studyflow-ai.png";
import studyflowProgress from "../assets/projects/studyflow/studyflow-progress.png";

function StudyFlow() {
  return (
    <main>
      <section className="section">
        <p className="eyebrow">CASE STUDY 03</p>

        <h1>StudyFlow</h1>

        <p className="hero-text">
          A student productivity web application that brings study planning,
          sessions, progress tracking, learning reflections, and AI-assisted
          features into one workflow.
        </p>

        <div className="project-meta">
          <div>
            <span>Type</span>
            <strong>Student Productivity App</strong>
          </div>

          <div>
            <span>Stack</span>
            <strong>Next.js + TypeScript</strong>
          </div>

          <div>
            <span>Deployment</span>
            <strong>Vercel</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">OVERVIEW</p>

        <h2>A complete study workflow.</h2>

        <p className="about-text">
          StudyFlow is designed around the different stages of a student's
          study routine, from planning and scheduling to focused study
          sessions and reviewing progress.
        </p>

        <p className="about-text">
          The application combines a dashboard, timetable, study timer,
          progress tracking, learning reflections, settings, and AI-assisted
          functionality in one interface.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">THE WORKFLOW</p>

        <h2>Plan. Study. Reflect. Improve.</h2>

        <div className="case-study-grid">
          <article>
            <h3>Plan</h3>
            <p>
              Organize study activities and use the timetable to structure
              upcoming work.
            </p>
          </article>

          <article>
            <h3>Study</h3>
            <p>
              Use focused study sessions and the built-in timer to stay on
              task.
            </p>
          </article>

          <article>
            <h3>Track</h3>
            <p>
              Monitor progress and see how study activity develops over time.
            </p>
          </article>

          <article>
            <h3>Reflect</h3>
            <p>
              Record learning reflections and use them as part of the study
              workflow.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">THE PRODUCT</p>

        <h2>Planning and organization.</h2>

        <div
          style={{
            display: "grid",
            gap: "40px",
            marginTop: "48px",
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              src={studyflowHome}
              alt="StudyFlow home page"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Home</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={studyflowDashboard}
              alt="StudyFlow dashboard"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Dashboard</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={studyflowTimetable}
              alt="StudyFlow timetable"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Timetable</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">STUDY TOOLS</p>

        <h2>Supporting the actual study session.</h2>

        <div
          style={{
            display: "grid",
            gap: "40px",
            marginTop: "48px",
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              src={studyflowTimer}
              alt="StudyFlow study timer"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Study timer</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={studyflowProgress}
              alt="StudyFlow progress tracking"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Progress tracking</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={studyflowLearnings}
              alt="StudyFlow learning reflections"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Learning reflections</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">AI & PERSONALIZATION</p>

        <h2>Adapting the experience.</h2>

        <div
          style={{
            display: "grid",
            gap: "40px",
            marginTop: "48px",
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              src={studyflowSettings}
              alt="StudyFlow settings screen"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Settings</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={studyflowAI}
              alt="StudyFlow AI feature"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>AI-assisted functionality</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">WHAT I LEARNED</p>

        <h2>Building a larger product workflow.</h2>

        <p className="about-text">
          StudyFlow gave me experience working with Next.js and TypeScript
          while building a multi-page student-focused application.
        </p>

        <p className="about-text">
          It also helped me understand how separate features such as
          scheduling, timers, progress tracking, reflections, and AI
          functionality can fit together as one product.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">PROJECT</p>

        <h2>Try the live project.</h2>

        <p className="about-text">
          StudyFlow is deployed publicly and its source code is available on
          GitHub.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            marginTop: "24px",
          }}
        >
          <a
            href="https://study-flow-nine-pearl.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            View Live Project ↗
          </a>

          <a
            href="https://github.com/MeghanaReddyG7/StudyFlow"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            View GitHub ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default StudyFlow;