
import { useState } from "react";
import PageHeader from "../components/PageHeader";


const Contact = () => {
  const params = new URLSearchParams(window.location.search);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: params.get("service") || "Business Website Development",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setError("");

    const submissionData = new URLSearchParams({
      "form-name": "project-enquiry",
      "bot-field": "",
      ...formData,
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: submissionData.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        service: "Business Website Development",
        message: "",
      });
    } catch (err) {
      setError(
        "Sorry, your enquiry could not be submitted. Please try again or contact me through WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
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

          <form
            className="contact-form"
            name="project-enquiry"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input
              type="hidden"
              name="form-name"
              value="project-enquiry"
            />

            <p hidden>
              <label>
                Don't fill this out:
                <input name="bot-field" tabIndex="-1" />
              </label>
            </p>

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
              <option value="Business Website Development">
                Business Website Development
              </option>
              <option value="Landing Page Development">
                Landing Page Development
              </option>
              <option value="Website Redesign">
                Website Redesign
              </option>
              <option value="Business Starter">
                Business Starter Package
              </option>
              <option value="Professional Business">
                Professional Business Package
              </option>
              <option value="Premium Business">
                Premium Business Package
              </option>
              <option value="Additional Website Page">
                Additional Website Page
              </option>
              <option value="Website Maintenance">
                Website Maintenance
              </option>
              <option value="Other Enquiry">
                Other Enquiry
              </option>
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

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Project Enquiry ↗"}
            </button>

            {submitted && (
              <p role="status" className="form-success">
                Thank you! Your enquiry has been submitted successfully.
                I'll get back to you soon.
              </p>
            )}

            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}

            <small className="form-note">
              Your enquiry will be submitted securely through this website.
            </small>
          </form>

        </div>
      </section>
    </>
  );
};

export default Contact;
