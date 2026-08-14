import Button from "../components/Button";
import ContactForm from "../components/ContactForm";
import DeliveryValidator from "../components/DeliveryValidator";
import PlaceholderPanel from "../components/PlaceholderPanel";
import Reveal from "../components/Reveal";
import { siteConfig } from "../config/siteConfig";
import { useSeo } from "../hooks/useSeo";
import "./DeliveryContact.css";

const STEPS = [
  {
    number: "01",
    title: "Place Your Order",
    description: "Choose your products and submit your delivery information.",
  },
  {
    number: "02",
    title: "We Coordinate Delivery",
    description: "We coordinate the delivery timing with you.",
  },
  {
    number: "03",
    title: "Your Panels Arrive",
    description: "Your panels arrive within the agreed delivery window.",
  },
];

export default function DeliveryContact() {
  useSeo({
    title: "Delivery & Contact",
    description:
      "Local delivery within our Portland, Oregon service area, plus how to reach I Panel LLC.",
  });

  return (
    <>
      <section className="delivery-hero">
        <div className="container delivery-hero__grid">
          <div className="delivery-hero__content">
            <span className="eyebrow">Delivery</span>
            <h1>Zero Freight. Local Delivery.</h1>
            <p>{siteConfig.delivery.summary}</p>
            <Button to="/shop">Shop I Panels</Button>
          </div>
          <div className="delivery-hero__media">
            <PlaceholderPanel label="Local Delivery" tone="walnut" ratio="4 / 5" slats={9} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container delivery-windows__grid">
          <Reveal className="delivery-windows__media">
            <PlaceholderPanel label="Scheduled Delivery" ratio="4 / 3" slats={7} />
          </Reveal>
          <Reveal className="delivery-windows__content" delay={80}>
            <span className="eyebrow" aria-hidden="true">⬢ Delivery windows</span>
            <h2>Scheduled Delivery Windows</h2>
            <p>
              We coordinate with you for a precise 2-hour delivery window, ensuring you know
              exactly when to expect your panels. Our vans are loaded with care to prevent as much
              transit damage as possible.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="delivery-process">
            {STEPS.map((step) => (
              <div key={step.number} className="delivery-process__step">
                <span className="delivery-process__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="check-availability">
        <div className="container delivery-service-area">
          <div className="delivery-service-area__text">
            <span className="eyebrow">Service area</span>
            <h2>Serving Portland, Oregon</h2>
            <p>
              I Panel LLC's local delivery is limited to our supported Portland, Oregon service
              area. Enter your address below to check availability before you order.
            </p>
          </div>
          <div className="delivery-service-area__validator">
            <DeliveryValidator />
          </div>
        </div>
      </section>

      <section className="section section--muted" id="contact">
        <div className="container delivery-contact__grid">
          <div className="delivery-contact__info">
            <span className="eyebrow">Contact</span>
            <h2>Get in touch</h2>
            <ul>
              <li>
                <span className="delivery-contact__label">Location</span>
                {siteConfig.location.displayLocation}
              </li>
              <li>
                <span className="delivery-contact__label">Phone</span>
                {siteConfig.contact.phone}
              </li>
              <li>
                <span className="delivery-contact__label">Email</span>
                {siteConfig.contact.email}
              </li>
            </ul>
          </div>
          <div className="delivery-contact__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
