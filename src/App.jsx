import "./App.css";

function App() {
  return (
    <main className="container">
      <header className="navbar">
        <div className="logo">HUMSEC<span>.</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#support">Support</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <p className="badge">
          HUMSEC DEVELOPER PLATFORM
        </p>

        <h1>
          Building intelligent
          <span> developer solutions.</span>
        </h1>

        <p className="description">
          HUMSEC Developers builds artificial intelligence
          systems, developer tools, software platforms
          and GitHub integrations.
        </p>

        <div className="actions">
          <a className="primary" href="#projects">
            Explore Projects
          </a>

          <a
            className="secondary"
            href="https://github.com/humsechugz-alt"
            target="_blank"
            rel="noreferrer"
          >
            GitHub Profile
          </a>
        </div>
      </section>

      <section id="projects">
        <h2>What We Build</h2>

        <div className="grid">
          <article>
            <span>01</span>
            <h3>Artificial Intelligence</h3>
            <p>
              Intelligent assistants, research systems
              and software automation.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Developer Tools</h3>
            <p>
              Tools for building, managing and
              improving software applications.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>GitHub Integrations</h3>
            <p>
              Repository dashboards and developer
              applications designed for the GitHub API.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Software Research</h3>
            <p>
              Experimental platforms, prototypes
              and emerging technology projects.
            </p>
          </article>
        </div>
      </section>

      <section className="support" id="support">
        <h2>Developer Support</h2>

        <p>
          Get in touch for support, feedback
          and developer inquiries.
        </p>

        <a href="mailto:humsechugz@gmail.com">
          Contact Support
        </a>
      </section>

      <footer>
        <p>Built by HUMSEC HUGZ</p>
        <p>Powered by HUMSEC Developers</p>
        <small>© 2026 HUMSEC</small>
      </footer>
    </main>
  );
}

export default App;
