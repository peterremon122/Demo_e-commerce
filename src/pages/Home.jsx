import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import ProductGrid from "../components/ProductGrid";
import ProjectCard from "../components/ProjectCard";
import PlaceholderPanel from "../components/PlaceholderPanel";
import Reveal from "../components/Reveal";
import { getFeaturedProducts } from "../data/products";
import { projects } from "../data/projects";
import { siteConfig } from "../config/siteConfig";
import { useSeo } from "../hooks/useSeo";
import "./Home.css";

const BENEFITS = [
  {
    icon: "◧",
    heading: "Local Service",
    description: "Based in Portland, Oregon, and focused on serving the local community.",
  },
  {
    icon: "▤",
    heading: "Practical Selection",
    description: "A focused range of panels and accessories chosen to cover common project needs.",
  },
  {
    icon: "▥",
    heading: "Convenient Delivery",
    description: "Local delivery coordinated directly with you — see our Delivery & Contact page for details.",
  },
  {
    icon: "◫",
    heading: "Straightforward Ordering",
    description: "Browse, add to your bag, and check out online with a simple, guided process.",
  },
];

export default function Home() {
  useSeo({
    title: "Home",
    description:
      "I Panel LLC sells panels and accessories with local delivery in Portland, Oregon. Shop panels or browse local projects for inspiration.",
  });

  const featured = getFeaturedProducts();

  return (
    <>
      {/* HERO */}
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__content">
            <span className="eyebrow">{siteConfig.businessName}</span>
            <h1>Panels built for real Portland projects.</h1>
            <p className="home-hero__lede">
              I Panel LLC supplies panels and accessories to Portland-area customers, with a simple
              online ordering process and local delivery coordinated directly with you.
            </p>
            <div className="home-hero__actions">
              <Button to="/shop">Shop I Panels</Button>
              <Button to="/local-projects" variant="secondary">
                Explore Local Projects
              </Button>
            </div>
          </div>
          <div className="home-hero__media">
            <PlaceholderPanel label="I Panel LLC" tone="walnut" ratio="4 / 5" slats={9} />
          </div>
        </div>
      </section>

      {/* PRODUCT INTRO */}
      <section className="section">
        <div className="container home-intro__grid">
          <Reveal className="home-intro__media">
            <PlaceholderPanel label="I Panels" ratio="4 / 3" slats={7} />
          </Reveal>
          <Reveal className="home-intro__content" delay={80}>
            <span className="eyebrow">What we sell</span>
            <h2>A focused line of panels, built to be practical.</h2>
            <p>
              I Panels are designed to be a straightforward, dependable option for interior panel
              projects — from single accent walls to larger installations. Pair them with our
              accessories for a cleaner, more finished install.
            </p>
            <Button to="/shop" variant="ghost">
              Explore the Shop →
            </Button>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section section--muted">
        <div className="container">
          <SectionHeader
            eyebrow="Shop"
            title="Featured I Panels"
            description="A look at our current panel lineup. Every panel is available with matching accessories."
          />
          <ProductGrid products={featured} />
        </div>
      </section>

      {/* WHY I PANEL */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Why I Panel" title="Built around local service" align="center" />
          <div className="home-benefits">
            {BENEFITS.map((benefit) => (
              <Reveal as="div" key={benefit.heading} className="home-benefit">
                <span className="home-benefit__icon" aria-hidden="true">{benefit.icon}</span>
                <h3>{benefit.heading}</h3>
                <p>{benefit.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL DELIVERY */}
      <section className="section section--dark">
        <div className="container home-delivery__grid">
          <Reveal className="home-delivery__media">
            <PlaceholderPanel label="Local Delivery" tone="dark" ratio="4 / 3" slats={7} />
          </Reveal>
          <Reveal className="home-delivery__content" delay={80}>
            <span className="eyebrow">Portland, Oregon</span>
            <h2>Local delivery, without the freight hassle.</h2>
            <p>
              I Panel LLC serves its local Portland service area directly — no freight terminals,
              no shipping guesswork. Check your address at checkout to confirm availability.
            </p>
            <Button to="/delivery-contact" variant="secondary">
              Delivery &amp; Contact
            </Button>
          </Reveal>
        </div>
      </section>

      {/* LOCAL PROJECTS PREVIEW */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Inspiration"
            title="Local Projects"
            description="A look at how I Panel products can come together in a real space."
          />
          <div className="home-projects-grid">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="home-projects__cta">
            <Button to="/local-projects" variant="ghost">
              View Local Projects →
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section--muted home-final-cta">
        <div className="container home-final-cta__inner">
          <h2>Ready to get started?</h2>
          <p>Browse the shop or reach out with questions about your project and delivery.</p>
          <div className="home-final-cta__actions">
            <Button to="/shop">Shop I Panels</Button>
            <Button to="/delivery-contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
