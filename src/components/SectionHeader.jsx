import "./SectionHeader.css";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left", // left | center
  as: Tag = "h2",
}) {
  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Tag className="section-header__title">{title}</Tag>
      {description ? <p className="section-header__desc">{description}</p> : null}
    </div>
  );
}
