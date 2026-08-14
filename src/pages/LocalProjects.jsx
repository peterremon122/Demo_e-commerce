import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";
import TestimonialCard from "../components/TestimonialCard";
import SectionHeader from "../components/SectionHeader";
import PlaceholderPanel from "../components/PlaceholderPanel";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { testimonials } from "../data/testimonials";
import { useSeo } from "../hooks/useSeo";
import "./LocalProjects.css";

export default function LocalProjects() {
  useSeo({
    title: "Local Projects",
    description: "See example local projects using I Panel products in Portland, Oregon.",
  });

  return (
    <>
      <section className="local-hero">
        <div className="container local-hero__grid">
          <div className="local-hero__content">
            <span className="eyebrow">Local Projects</span>
            <h1>Built for real local projects.</h1>
            <p>
              I Panel products are meant to be used — from single accent walls to larger installs
              around a Portland home. Here's a look at how they can come together.
            </p>
            <Button to="/shop">Shop I Panels</Button>
          </div>
          <div className="local-hero__media">
            <PlaceholderPanel label="Local Projects" tone="walnut" ratio="4 / 5" slats={9} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Examples"
            title="Project Showcase"
            description="These are example concepts, not completed customer installs — real project photography will be added here as it becomes available."
          />
          <div className="local-projects__grid">
            {projects.map((project, i) => (
              <Reveal as="div" key={project.id} delay={i * 60}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeader
            eyebrow="Testimonials"
            title="What customers say"
            description="Placeholder reviews shown below — real testimonials will replace these once collected."
            align="center"
          />
          <div className="local-projects__testimonials">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section local-cta">
        <div className="container local-cta__inner">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you're working on, or browse the shop to get started.</p>
          <div className="local-cta__actions">
            <Button to="/shop">Shop I Panels</Button>
            <Button to="/delivery-contact" variant="secondary">Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
