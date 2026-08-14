import PlaceholderPanel from "./PlaceholderPanel";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <PlaceholderPanel label={project.title} tone="walnut" ratio="4 / 3" slats={8} />
      <div className="project-card__body">
        {project.isPlaceholder ? <span className="project-card__tag">Example project</span> : null}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.productUsed ? (
          <span className="project-card__product">Product used: {project.productUsed}</span>
        ) : null}
      </div>
    </article>
  );
}
