import { useEffect } from "react";
import { siteConfig } from "../config/siteConfig";

function setMetaTag(name, content, attr = "name") {
  let tag = document.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

/**
 * Sets the document title and meta description/Open Graph tags for the
 * current page. No routing dependency — just plain document APIs, kept
 * intentionally lightweight per the "no unnecessary dependencies" brief.
 */
export function useSeo({ title, description } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${siteConfig.businessName}` : siteConfig.seo.defaultTitle;
    const desc = description || siteConfig.seo.defaultDescription;

    document.title = fullTitle;
    setMetaTag("description", desc);
    setMetaTag("og:title", fullTitle, "property");
    setMetaTag("og:description", desc, "property");
    setMetaTag("og:type", "website", "property");
    setMetaTag("og:site_name", siteConfig.businessName, "property");
  }, [title, description]);
}

export default useSeo;
