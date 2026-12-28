
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageSEO = {
  "/": {
    title: "Victor Web Solutions | Professional Web Developer",
    description:
      "Victor Web Solutions builds modern, responsive and professional websites for businesses, startups and entrepreneurs in Nigeria and worldwide.",
  },

  "/about": {
    title: "About Victor | Web Developer & Graphic Designer",
    description:
      "Learn about Victor Omotayo, a web developer and graphic designer creating modern digital experiences for businesses and individuals.",
  },

  "/services": {
    title: "Website Design & Development Services | Victor",
    description:
      "Explore professional website development, landing page design and website redesign services by Victor Web Solutions.",
  },

  "/portfolio": {
    title: "Web Development Portfolio | Victor Web Solutions",
    description:
      "Explore web development projects including Student Assist Hub, Family Lineage App and Prime Estates by Victor Web Solutions.",
  },

  "/contact": {
    title: "Contact Victor Web Solutions | Start Your Project",
    description:
      "Ready to build your website? Contact Victor Web Solutions for professional website design and development in Nigeria and worldwide.",
  },
};

const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const currentPage = pageSEO[pathname];

    const title = currentPage
      ? currentPage.title
      : "Page Not Found | Victor Web Solutions";

    const description = currentPage
      ? currentPage.description
      : "The page you are looking for could not be found.";

    document.title = title;

    const updateMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    updateMeta("name", "description", description);

    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);

    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `${window.location.origin}${pathname}`
    );

    updateMeta(
      "name",
      "robots",
      currentPage ? "index, follow" : "noindex, nofollow"
    );
  }, [pathname]);

  return null;
};

export default SEO;
