
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand footer-logo">
              <span className="brand-icon">V.</span>
              <span>
                <strong>VICTOR</strong>
                <small>WEB SOLUTIONS</small>
              </span>
            </Link>

            <p>
              Building modern digital experiences that help businesses
              establish their online presence and grow.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio</Link>
          </div>

          <div>
            <h4>Services</h4>
            <Link to="/services">Business Websites</Link>
            <Link to="/services">Landing Pages</Link>
            <Link to="/services">Website Redesign</Link>
            <Link to="/services">Responsive Design</Link>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <a href="mailto:your-email@example.com">
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noreferrer"
            >
              Behance
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Victor Web Solutions.
            All rights reserved.
          </p>
          <p>Designed and developed by Victor Omotayo.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
