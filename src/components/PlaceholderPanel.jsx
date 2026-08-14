import "./PlaceholderPanel.css";

/**
 * Stands in for real photography anywhere the site needs a product,
 * lifestyle, or project image. No real photography was supplied for
 * this build, so every instance is visually marked as a placeholder
 * (small corner tag) per the project brief — swap the rendered node
 * for a real <img> once photos exist in src/assets/images/*.
 *
 * `tone` selects a palette variant so placeholders don't feel monotonous
 * across a page (e.g. hero vs. product card vs. dark section).
 */
export default function PlaceholderPanel({
  label,
  tone = "default",
  ratio = "4 / 3",
  slats = 7,
  className = "",
}) {
  return (
    <div
      className={`placeholder-panel placeholder-panel--${tone} ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={label ? `${label} — placeholder image` : "Placeholder image"}
    >
      <div className="placeholder-panel__slats" aria-hidden="true">
        {Array.from({ length: slats }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="placeholder-panel__tag">Image placeholder</div>
      {label ? <div className="placeholder-panel__label">{label}</div> : null}
    </div>
  );
}
