
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const About = () => {
  const skills = [
    ["React", "Frontend development"],
    ["JavaScript", "Interactive functionality"],
    ["HTML5", "Semantic web structure"],
    ["CSS3", "Responsive web interfaces"],
    ["Node.js", "Backend development"],
    ["Express.js", "Server-side applications"],
    ["PostgreSQL", "Database management"],
    ["Git & GitHub", "Version control"],
    ["Graphic Design", "Visual communication"],
    ["Figma", "Interface design"],
  ];

  const reasons = [
    {
      number: "01",
      title: "Design Meets Functionality",
      description:
        "I combine visual creativity with technical development to create websites that look professional and work effectively.",
    },
    {
      number: "02",
      title: "Responsive Experiences",
      description:
        "I build interfaces designed to provide a consistent experience across smartphones, tablets and desktop devices.",
    },
    {
      number: "03",
      title: "Business-Focused Solutions",
      description:
        "I focus on understanding business goals and creating digital solutions that help businesses connect with their customers.",
    },
  ];

  return (
    <>
      <PageHeader
        label="ABOUT ME"
        title="The Creative Mind Behind the Code."
        description="Combining web development and visual design to help businesses build meaningful digital experiences."
      />

      <section className="section">
        <div className="container about-grid">
          
            <div className="about-visual about-photo">
              <img
                src="/images/victor-omotayo.webp"
                alt="Victor Omotayo - Web Developer and Graphic Designer"
                className="about-profile-image"
              />

              <div className="about-photo-caption">
                <span>VICTOR OMOTAYO</span>
                <small>WEB DEVELOPER & DIGITAL CREATIVE</small>
              </div>
            </div>


          <div className="about-content">
            <span className="eyebrow">MY STORY</span>

            <h2>
              Turning Creative Ideas Into Functional Digital Experiences.
            </h2>

            <p>
              I'm Victor Omotayo, a web developer and graphic designer
              passionate about using technology and creativity to solve
              problems and create meaningful digital experiences.
            </p>

            <p>
              My background in graphic design has helped me develop
              an understanding of visual communication, branding,
              typography and user-focused design. I combine this
              creative foundation with modern web development to
              build attractive and functional websites.
            </p>

            <p>
              I work with technologies such as React, JavaScript,
              HTML, CSS, Node.js and PostgreSQL to transform ideas
              into responsive websites and web applications.
            </p>

            <p>
              Through Victor Web Solutions, I aim to help startups,
              small businesses and entrepreneurs establish a strong
              online presence through professional website solutions.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Let's Work Together ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MY TOOLKIT</span>
              <h2>Skills & Technologies</h2>
              <p>
                The creative and technical tools I use to bring
                digital ideas to life.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {skills.map(([skill, description]) => (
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

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHY WORK WITH ME</span>
              <h2>More Than Just Building Websites.</h2>
              <p>
                My goal is to deliver digital experiences that
                combine creativity, functionality and business value.
              </p>
            </div>
          </div>

          <div className="services-grid">
            {reasons.map((reason) => (
              <article className="service-card" key={reason.number}>
                <span className="service-number">
                  {reason.number}
                </span>

                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-section">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's Build Something That Moves Your Business Forward.</h2>
          <p>
            Have an idea, need a business website or want to improve
            your existing online presence? Let's discuss it.
          </p>

          <Link to="/contact" className="btn btn-primary">
            Start a Project ↗
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
