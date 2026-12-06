import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // Handle navigation to a specific section or form
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const targetId = hash.slice(1);

        const targetElement =
          document.getElementById(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: "instant",
          });
        }
      });

      return () => cancelAnimationFrame(frame);
    }

    // Normal page navigation
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname, search, hash]);

  return null;
}