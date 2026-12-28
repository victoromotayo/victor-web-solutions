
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

const faqItems = [
  {
    question: "How long does it take to develop a website?",
    answer:
      "The timeline depends on the size and complexity of the project. A standard business website may take approximately 1–3 weeks, while larger projects may require more time. The timeline will be agreed upon before development begins.",
  },
  {
    question: "Do I need to provide my own domain and hosting?",
    answer:
      "You can provide your own domain and hosting, or I can guide you through purchasing and setting them up. Domain registration and hosting costs are separate from the website development fee.",
  },
  {
    question: "Do you require payment before starting a project?",
    answer:
      "Yes. I require a 60% deposit before starting a project, with the remaining 40% payable before the final website launch.",
  },
  {
    question: "Can I request changes after my website is completed?",
    answer:
      "Yes. Each package includes a specified number of revision rounds. Additional changes or new features outside the agreed project scope may attract extra charges.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Absolutely! Victor Web Solutions works with businesses and individuals in Nigeria and internationally. Payments can be discussed in Naira or US Dollars.",
  },
  {
    question: "Do you provide website maintenance after delivery?",
    answer:
      "Yes. Website maintenance is available as an additional service. This can include content updates, routine checks, minor fixes and general website support, depending on the agreed maintenance scope.",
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


            <section className="additional-services">
              <div className="additional-heading">
                <span className="eyebrow">MORE WAYS I CAN HELP</span>
                <h2>Additional Services</h2>
                <p>
                  Need something beyond the packages? You can
                  choose any of these services separately.
                </p>
              </div>

              <div className="additional-services-grid">
                <article className="additional-service-card">
                  <div className="additional-service-icon">↗</div>
                  <h3>Landing Page Development</h3>
                  <p>
                    A focused, conversion-friendly landing page
                    for your product, campaign or business.
                  </p>
                  <div className="additional-price">
                    <strong>₦50,000</strong>
                    <span>$40</span>
                  </div>
                  <Link
                    to="/contact?service=Landing%20Page%20Development"
                    className="additional-service-link"
                  >
                    Request Service →
                  </Link>
                </article>

                <article className="additional-service-card">
                  <div className="additional-service-icon">✎</div>
                  <h3>Website Redesign</h3>
                  <p>
                    Give your existing website a fresh,
                    professional and modern appearance.
                  </p>
                  <div className="additional-price">
                    <strong>₦70,000</strong>
                    <span>$50</span>
                  </div>
                  <Link
                    to="/contact?service=Website%20Redesign"
                    className="additional-service-link"
                  >
                    Request Service →
                  </Link>
                </article>

                <article className="additional-service-card">
                  <div className="additional-service-icon">＋</div>
                  <h3>Additional Website Page</h3>
                  <p>
                    Add extra pages to your existing website
                    beyond your selected package.
                  </p>
                  <div className="additional-price">
                    <strong>₦15,000</strong>
                    <span>$12</span>
                  </div>
                  <Link
                    to="/contact?service=Additional%20Website%20Page"
                    className="additional-service-link"
                  >
                    Request Service →
                  </Link>
                </article>

                <article className="additional-service-card">
                  <div className="additional-service-icon">⚙</div>
                  <h3>Website Maintenance</h3>
                  <p>
                    Keep your website updated, maintained
                    and running smoothly.
                  </p>
                  <div className="additional-price">
                    <strong>₦20,000/month</strong>
                    <span>$15/month</span>
                  </div>
                  <Link
                    to="/contact?service=Website%20Maintenance"
                    className="additional-service-link"
                  >
                    Request Service →
                  </Link>
                </article>
              </div>
            </section>

          
          <section className="faq-section">
            <div className="faq-container">
              <div className="faq-heading">
                <span className="eyebrow">GOT QUESTIONS?</span>
                <h2>Frequently Asked Questions</h2>
                <p>
                  Everything you need to know before starting
                  your website project with me.
                </p>
              </div>

              <div className="faq-list">
                {faqItems.map((item, index) => (
                  <details className="faq-item" key={index}>
                    <summary>
                      <span>{item.question}</span>
                      <span className="faq-icon"></span>
                    </summary>

                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </details>
                ))}
              </div>

              <div className="faq-contact">
                <p>Still have questions about your project?</p>
                <Link to="/contact" className="btn btn-primary">
                  Let's Talk About Your Project ↗
                </Link>
              </div>
            </div>
          </section>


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
