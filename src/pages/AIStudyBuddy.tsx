import aiStudyBuddyHome from "../assets/projects/ai-study-buddy/ai-studybuddyhome.png";
import aiStudyBuddyOptions from "../assets/projects/ai-study-buddy/ai-studybuddyoptions.png";

function AIStudyBuddy() {
  return (
    <main>
      <section className="section">
        <p className="eyebrow">CASE STUDY 02</p>

        <h1>AI Study Buddy</h1>

        <p className="hero-text">
          An AI-powered learning assistant that helps students learn a topic
          through explanations, questions, real-life examples, and quizzes.
        </p>

        <div className="project-meta">
          <div>
            <span>Type</span>
            <strong>AI Learning Application</strong>
          </div>

          <div>
            <span>Stack</span>
            <strong>Python + Streamlit</strong>
          </div>

          <div>
            <span>AI</span>
            <strong>Google Gemini</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">OVERVIEW</p>

        <h2>Learning in different ways.</h2>

        <p className="about-text">
          AI Study Buddy is an AI-powered learning assistant built with
          Python, Streamlit, and the Google Gemini API.
        </p>

        <p className="about-text">
          Instead of giving users only one type of response, the application
          lets them choose how they want to learn a topic.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">HOW IT WORKS</p>

        <h2>Choose a topic. Choose a learning mode.</h2>

        <ol className="process-list">
          <li>
            <strong>1. Enter a topic</strong>
            <span>
              The user enters the subject or concept they want to learn.
            </span>
          </li>

          <li>
            <strong>2. Choose a mode</strong>
            <span>
              The user can choose Explain, Ask Anything, Real-Life Example,
              or Quiz.
            </span>
          </li>

          <li>
            <strong>3. Generate</strong>
            <span>
              The application sends the request to the Google Gemini API.
            </span>
          </li>

          <li>
            <strong>4. Learn</strong>
            <span>
              Gemini generates content based on the selected learning mode.
            </span>
          </li>
        </ol>
      </section>

      <section className="section">
        <p className="eyebrow">LEARNING MODES</p>

        <h2>Four ways to learn.</h2>

        <div className="case-study-grid">
          <article>
            <h3>Explain</h3>
            <p>
              Get a clear explanation of a topic in an easy-to-understand
              format.
            </p>
          </article>

          <article>
            <h3>Ask Anything</h3>
            <p>
              Ask questions related to the topic and receive an AI-powered
              answer.
            </p>
          </article>

          <article>
            <h3>Real-Life Example</h3>
            <p>
              Understand concepts through practical real-world examples.
            </p>
          </article>

          <article>
            <h3>Quiz</h3>
            <p>
              Test understanding using AI-generated quiz questions.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">THE PRODUCT</p>

        <h2>The actual interface.</h2>

        <div
          style={{
            display: "grid",
            gap: "40px",
            marginTop: "48px",
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              src={aiStudyBuddyHome}
              alt="AI Study Buddy home screen"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>AI Study Buddy home</figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <img
              src={aiStudyBuddyOptions}
              alt="AI Study Buddy learning options"
              style={{
                width: "100%",
                display: "block",
                borderRadius: "16px",
                border: "1px solid #e5e7eb",
              }}
            />
            <figcaption>Learning modes</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">WHAT I LEARNED</p>

        <h2>Building with generative AI.</h2>

        <p className="about-text">
          This project gave me practical experience with prompt engineering,
          Google Gemini API integration, Streamlit interface development,
          and building an interactive AI application.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">PROJECT</p>

        <h2>Explore the source.</h2>

        <p className="about-text">
          The complete project is available on GitHub.
        </p>

        <a
          href="https://github.com/MeghanaReddyG7/AI_Learning_Buddy"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          View AI Study Buddy on GitHub ↗
        </a>
      </section>
    </main>
  );
}

export default AIStudyBuddy;