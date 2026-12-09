import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSeo, getSeoTags } from "../../shared/seoConfig.js";

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const existing = new Map();
    for (const element of document.head.querySelectorAll("[data-seo]")) {
      const key = element.dataset.seo;
      if (existing.has(key)) {
        element.remove();
      } else {
        existing.set(key, element);
      }
    }

    for (const { tag, attributes, content } of getSeoTags(getPageSeo(pathname))) {
      const key = attributes["data-seo"];
      const element = existing.get(key) ?? document.createElement(tag);
      for (const [name, value] of Object.entries(attributes)) {
        if (element.getAttribute(name) !== String(value)) {
          element.setAttribute(name, value);
        }
      }
      if (content !== undefined && element.textContent !== content) {
        element.textContent = content;
      }
      if (!element.parentNode) document.head.append(element);
      existing.delete(key);
    }

    for (const element of existing.values()) element.remove();
  }, [pathname]);

  return null;
}
