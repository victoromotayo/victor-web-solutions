
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="status-dot"></span>
              WEB DEVELOPER & DIGITAL SOLUTIONS
            </span>

            <h1>
              Building Websites
              <br />
              That Move Your
              <br />
              <span>Business Forward.</span>
            </h1>

            <p>
              I help businesses, startups and entrepreneurs establish
              a strong online presence through modern, responsive
              and user-friendly websites.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a Project <span>↗</span>
              </Link>

              <Link to="/portfolio" className="btn btn-outline">
                Explore My Work
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">✓</div>
              <span>Creative thinking. Clean development. Real solutions.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            <div className="hero-code-card">
              <div className="code-top">
                <div className="code-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>victor.js</span>
              </div>

              <div className="code-body">
                <p><span className="code-purple">const</span> developer = {"{"}</p>
                <p className="code-indent">name: <span className="code-green">"Victor"</span>,</p>
                <p className="code-indent">role: <span className="code-green">"Web Developer"</span>,</p>
                <p className="code-indent">passion: <span className="code-green">"Building Solutions"</span>,</p>
                <p className="code-indent">focus: <span className="code-green">"Your Success"</span></p>
                <p>{"}"}</p>
                <br />
                <p><span className="code-purple">return</span> <span className="code-blue">greatWebsites</span>();</p>
              </div>
            </div>

            <div className="floating-card floating-card-one">
              <span>✦</span>
              <div>
                <strong>Modern Design</strong>
                <small>Built for your brand</small>
              </div>
            </div>

            <div className="floating-card floating-card-two">
              <span>⌘</span>
              <div>
                <strong>Responsive</strong>
                <small>Every screen matters</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div>
            <strong>React</strong>
            <span>Frontend Development</span>
          </div>
          <div>
            <strong>Responsive</strong>
            <span>Mobile-first Experiences</span>
          </div>
          <div>
            <strong>Custom</strong>
            <span>Business Solutions</span>
          </div>
          <div>
            <strong>Modern</strong>
            <span>Web Technologies</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT I DO</span>
              <h2>Digital Solutions Designed Around Your Business.</h2>
            </div>
            <Link to="/services" className="text-link">
              Explore Services ↗
            </Link>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span className="service-icon">⌘</span>
              <h3>Business Websites</h3>
              <p>
                Professional websites that introduce your business,
                communicate your value and help customers reach you.
              </p>
              <Link to="/services">Learn More ↗</Link>
            </article>

            <article className="service-card">
              <span className="service-icon">✧</span>
              <h3>Landing Pages</h3>
              <p>
                Purpose-built pages designed to present your offer
                and encourage visitors to take action.
              </p>
              <Link to="/services">Learn More ↗</Link>
            </article>

            <article className="service-card">
              <span className="service-icon">↗</span>
              <h3>Website Redesign</h3>
              <p>
                Improve the appearance, usability and mobile
                experience of your existing website.
              </p>
              <Link to="/services">Learn More ↗</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section projects-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <h2>Projects That Reflect My Capabilities.</h2>
              <p>Explore selected development projects and concepts.</p>
            </div>
            <Link to="/portfolio" className="text-link">
              View All Projects ↗
            </Link>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's Build Something Great Together.</h2>
          <p>
            Tell me about your business and let's create a digital
            experience that works for you.
          </p>
          <Link to="/contact" className="btn btn-white">
            Let's Discuss Your Project ↗
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
