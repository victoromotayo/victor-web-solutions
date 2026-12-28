
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Business Website Development",
    description:
      "Establish a professional online presence with a custom website that showcases your brand, communicates your services and helps customers connect with your business.",
    idealFor: "Startups, small businesses, entrepreneurs and established brands.",
    features: [
      "Custom website design and layout",
      "Mobile and tablet responsiveness",
      "Business information and service pages",
      "Contact forms and WhatsApp integration",
      "Basic SEO setup",
      "Website deployment",
    ],
  },
  {
    number: "02",
    title: "Landing Page Development",
    description:
      "Turn visitors into potential customers with focused landing pages designed to promote your products, services, campaigns and special offers.",
    idealFor: "Product launches, digital products, promotions and marketing campaigns.",
    features: [
      "Conversion-focused page structure",
      "Compelling calls to action",
      "Responsive design",
      "Lead enquiry forms",
      "Product and service presentation",
      "Performance optimisation",
    ],
  },
  {
    number: "03",
    title: "Website Redesign",
    description:
      "Give your existing website a fresh, modern appearance while improving its usability, navigation and experience across different devices.",
    idealFor: "Businesses with outdated, difficult-to-use or poorly presented websites.",
    features: [
      "Modern visual redesign",
      "Mobile responsiveness improvements",
      "Navigation and layout improvements",
      "Content organisation",
      "User experience improvements",
      "Performance review",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We discuss your business, objectives, audience and the type of website you need.",
  },
  {
    number: "02",
    title: "Planning & Design",
    description:
      "I organise the website structure and develop a visual direction for your project.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "I turn the approved design into a functional, responsive website.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "After testing and your approval, your website is deployed and ready for visitors.",
  },
];


const pricingPlans = [
  {
    name: "Business Starter",
    label: "STARTER PACKAGE",
    naira: "₦80,000",
    dollar: "$60",
    description:
      "A professional online presence for startups and small businesses.",
    features: [
      "Up to 3 website pages",
      "Professional website design",
      "Mobile and tablet responsiveness",
      "About and services sections",
      "Contact form",
      "WhatsApp integration",
      "Basic SEO setup",
      "Website deployment",
    ],
    popular: false,
  },
  {
    name: "Professional Business",
    label: "MOST POPULAR",
    naira: "₦150,000",
    dollar: "$110",
    description:
      "A complete website solution for growing businesses.",
    features: [
      "Up to 5 website pages",
      "Custom website design",
      "Mobile and tablet responsiveness",
      "Services and portfolio sections",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "Basic SEO setup",
      "Performance optimisation",
      "Website deployment",
      "2 revision rounds",
    ],
    popular: true,
  },
  {
    name: "Premium Business",
    label: "ADVANCED PACKAGE",
    naira: "₦250,000+",
    dollar: "$180+",
    description:
      "Advanced website solutions for established businesses.",
    features: [
      "Up to 8 website pages",
      "Premium custom design",
      "Advanced interactive features",
      "Responsive layouts",
      "Advanced enquiry functionality",
      "SEO setup",
      "Performance optimisation",
      "Website deployment",
      "3 revision rounds",
    ],
    popular: false,
  },
];


const Services = () => {
  return (
    <>
      <PageHeader
        label="MY SERVICES"
        title="Web Solutions Designed for Your Business."
        description="From building your first business website to improving an existing one, I create digital experiences that help businesses grow their online presence."
      />

      <section className="section">
        <div className="container service-page-grid">
          {services.map((service) => (
            <article
              className="service-detail-card"
              key={service.number}
            >
              <span className="service-number">
                {service.number}
              </span>

              <h2>{service.title}</h2>

              <p>{service.description}</p>

              <div className="service-ideal">
                <strong>Ideal for:</strong>
                <p>{service.idealFor}</p>
              </div>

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


      <section className="section pricing-section">
        <div className="container">

          <div className="section-heading pricing-heading">
            <div>
              <span className="eyebrow">SIMPLE & TRANSPARENT PRICING</span>
              <h2>Choose the Right Website Package.</h2>
              <p>
                Professional website solutions designed to fit
                your business needs and budget.
              </p>
            </div>
          </div>

          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article
                className={`pricing-card ${
                  plan.popular ? "pricing-popular" : ""
                }`}
                key={plan.name}
              >
                <span className="pricing-label">
                  {plan.label}
                </span>

                <h3>{plan.name}</h3>

                <p className="pricing-description">
                  {plan.description}
                </p>

                <div className="pricing-amount">
                  <strong>{plan.naira}</strong>
                  <span>{plan.dollar}</span>
                </div>

                <small className="pricing-currency-note">
                  Naira / US Dollar
                </small>

                <div className="pricing-divider"></div>

                <h4>What's included</h4>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?service=${encodeURIComponent(
                    plan.name
                  )}`}
                  className={
                    plan.popular
                      ? "btn btn-primary pricing-button"
                      : "btn btn-outline pricing-button"
                  }
                >
                  Get Started ↗
                </Link>
              </article>
            ))}
          </div>

          <p className="pricing-note">
            Prices are starting estimates. Final quotes depend on
            project requirements. Domain, hosting and third-party
            subscription costs are billed separately. USD prices
            are indicative and may change with exchange rates.
          </p>

        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HOW I WORK</span>
              <h2>From Your Idea to a Live Website.</h2>
              <p>
                A straightforward process designed to keep your
                project organised from beginning to launch.
              </p>
            </div>
          </div>

          <div className="services-grid">
            {process.map((step) => (
              <article
                className="service-card"
                key={step.number}
              >
                <span className="service-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <h2>Not Sure Which Service You Need?</h2>

          <p>
            Tell me about your business or project. I'll help
            you identify a suitable website solution.
          </p>

          <Link to="/contact" className="btn btn-white">
            Let's Discuss Your Project ↗
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
