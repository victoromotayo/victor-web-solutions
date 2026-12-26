
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Business Website Development",
    description:
      "Professional websites tailored to your business identity, services and goals.",
    features: [
      "Custom website layout",
      "Mobile responsiveness",
      "Contact forms",
      "WhatsApp integration",
      "Basic SEO setup",
    ],
  },
  {
    number: "02",
    title: "Landing Page Development",
    description:
      "Focused landing pages for products, services, campaigns and promotions.",
    features: [
      "Conversion-focused layout",
      "Clear calls to action",
      "Responsive design",
      "Lead enquiry forms",
      "Performance optimisation",
    ],
  },
  {
    number: "03",
    title: "Website Redesign",
    description:
      "Modernise an existing website and improve its visual presentation and usability.",
    features: [
      "Visual improvements",
      "Mobile optimisation",
      "Navigation improvements",
      "Content organisation",
      "User experience improvements",
    ],
  },
];

const Services = () => {
  return (
    <>
      <PageHeader
        label="MY SERVICES"
        title="Solutions Built Around Your Goals."
        description="Practical web development services for businesses that want to establish and improve their online presence."
      />

      <section className="section">
        <div className="container service-page-grid">
          {services.map((service) => (
            <article className="service-detail-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>

              <h4>What's included</h4>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="btn btn-primary"
              >
                Request a Quote ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <h2>Not Sure Which Service You Need?</h2>
          <p>Tell me what you're trying to achieve. We can discuss the right solution.</p>
          <Link to="/contact" className="btn btn-white">
            Contact Me ↗
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
