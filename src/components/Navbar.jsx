import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useBag } from "../hooks/BagContext";
import { siteConfig } from "../config/siteConfig";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/local-projects", label: "Local Projects" },
  { to: "/delivery-contact", label: "Delivery & Contact" },
];

export default function Navbar() {
  const { itemCount, openDrawer } = useBag();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          {siteConfig.shortName.toUpperCase()} <span>LLC</span>
        </NavLink>

        <nav className="navbar__links navbar__links--desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `navbar__link${isActive ? " is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__bag"
            onClick={openDrawer}
            aria-label={`Open shopping bag, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          >
            Bag
            <span className="navbar__bag-count">{itemCount}</span>
          </button>

          <button
            type="button"
            className={`navbar__hamburger${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`navbar__mobile${menuOpen ? " is-open" : ""}`}>
        <nav aria-label="Mobile primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `navbar__mobile-link${isActive ? " is-active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
