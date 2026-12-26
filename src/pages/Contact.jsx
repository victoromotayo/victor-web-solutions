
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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Project enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Project Details:\n${formData.message}`
    );

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;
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
              I'll be happy to discuss how I can help.
            </p>

            <div className="contact-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <strong>geniusmimivike@gmail.com</strong>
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
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Project Enquiry</h3>

            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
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
              placeholder="Tell me about your project..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="btn btn-primary">
              Prepare Email Enquiry ↗
            </button>

            <small className="form-note">
              Your email application will open with your enquiry prepared.
            </small>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
