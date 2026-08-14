import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <span className="footer__logo">{siteConfig.shortName.toUpperCase()} LLC</span>
          <p>{siteConfig.tagline}</p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/local-projects">Local Projects</Link></li>
            <li><Link to="/delivery-contact">Delivery &amp; Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li>{siteConfig.location.displayLocation}</li>
            <li>{siteConfig.contact.phone}</li>
            <li>{siteConfig.contact.email}</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Social</h4>
          <ul>
            <li>
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer noopener">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} {siteConfig.businessName}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
