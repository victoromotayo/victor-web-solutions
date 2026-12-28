
import { useState } from "react";
import PageHeader from "../components/PageHeader";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Business Website Development",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Project Enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Hello Victor,\n\n` +
      `I would like to discuss a project with you.\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Service Required: ${formData.service}\n\n` +
      `Project Details:\n${formData.message}\n\n` +
      `I look forward to hearing from you.\n\n` +
      `Regards,\n${formData.name}`
    );

    window.location.href =
      `mailto:geniusmimivike@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHeader
        label="GET IN TOUCH"
        title="Let's Discuss Your Next Project."
        description="Have an idea, business or project that needs a website? I'd love to hear about it."
      />

      <section className="section">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="eyebrow">LET'S CONNECT</span>

            <h2>Have a Project in Mind?</h2>

            <p>
              Share a little about your business and what you need.
              I'll be happy to discuss how I can help bring your
              ideas to life.
            </p>

            <div className="contact-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <a href="mailto:geniusmimivike@gmail.com">
                  <strong>geniusmimivike@gmail.com</strong>
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span>⌖</span>
              <div>
                <small>Location</small>
                <strong>Nigeria · Available Worldwide</strong>
              </div>
            </div>

            <div className="contact-item">
              <span>↗</span>
              <div>
                <small>Availability</small>
                <strong>Open to New Projects</strong>
              </div>
            </div>

            <div className="contact-item">
              <span>✆</span>
              <div>
                <small>WhatsApp</small>
                <a
                  href="https://wa.me/2349018868246"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>+234 901 886 8246</strong>
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/2349018868246?text=Hello%20Victor%2C%20I%20am%20interested%20in%20your%20web%20development%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Chat on WhatsApp ↗
            </a>

            <div className="contact-note">
              <h4>Let's create something valuable.</h4>
              <p>
                Whether you need a new website, a landing page
                or a redesign, let's talk about your project.
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Project Enquiry</h3>

            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

            <label htmlFor="service">Service Required</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option>Business Website Development</option>
              <option>Landing Page Development</option>
              <option>Website Redesign</option>
              <option>Other Enquiry</option>
            </select>

            <label htmlFor="message">Project Details</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your business, project requirements and what you want to achieve..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
              minLength={10}
            />

            <button type="submit" className="btn btn-primary">
              Prepare Email Enquiry ↗
            </button>

            <small className="form-note">
              Your email application will open with your
              enquiry details prepared.
            </small>
          </form>

        </div>
      </section>
    </>
  );
};

export default Contact;
