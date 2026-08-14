import { Link } from "react-router-dom";
import "./Button.css";

/**
 * Reusable Button. Renders a <Link> when `to` is provided, an <a> when
 * `href` is provided, otherwise a native <button>.
 */
export default function Button({
  children,
  variant = "primary", // primary | secondary | ghost
  size = "md", // md | sm
  to,
  href,
  type = "button",
  disabled = false,
  loading = false,
  icon,
  className = "",
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${loading ? "btn--loading" : ""} ${className}`;

  const content = (
    <>
      {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
      <span className="btn__label">{children}</span>
      {icon && !loading ? <span className="btn__icon" aria-hidden="true">{icon}</span> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-disabled={disabled} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...rest}>
      {content}
    </button>
  );
}
