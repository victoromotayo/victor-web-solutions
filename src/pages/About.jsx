
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <PageHeader
        label="ABOUT ME"
        title="The Person Behind the Solutions."
        description="A little about my approach to technology, design and building meaningful digital experiences."
      />

      <section className="section">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-monogram">V.</div>
            <span>VICTOR OMOTAYO</span>
            <small>WEB DEVELOPER & DIGITAL CREATIVE</small>
          </div>

          <div className="about-content">
            <span className="eyebrow">MY STORY</span>
            <h2>Technology Should Solve Problems, Not Create Them.</h2>

            <p>
              I'm Victor Omotayo, a web developer and graphic designer
              passionate about building useful, attractive and
              accessible digital experiences.
            </p>

            <p>
              I work with modern web technologies to help businesses
              turn ideas into functional online platforms. My approach
              combines technical development, visual communication
              and an understanding of business needs.
            </p>

            <p>
              Through Victor Web Solutions, I aim to help startups,
              small businesses and entrepreneurs establish a
              professional digital presence.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Work With Me ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MY TOOLKIT</span>
              <h2>Technologies & Skills</h2>
            </div>
          </div>

          <div className="skills-grid">
            {[
              ["React", "Frontend development"],
              ["JavaScript", "Interactive functionality"],
              ["HTML5", "Semantic structure"],
              ["CSS3", "Responsive interfaces"],
              ["Node.js", "Backend development"],
              ["Express", "Server-side applications"],
              ["PostgreSQL", "Database management"],
              ["Git & GitHub", "Version control"],
              ["Graphic Design", "Visual communication"],
              ["Figma", "Interface design"],
            ].map(([skill, description]) => (
              <div className="skill-card" key={skill}>
                <span>✦</span>
                <div>
                  <strong>{skill}</strong>
                  <small>{description}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
