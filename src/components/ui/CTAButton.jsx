
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const variants = {
  primary:
    "bg-(--brand-blue-accessible) !text-white hover:bg-(--brand-blue-accessible-hover) hover:!text-white",

  secondary:
    "bg-[#10264A] !text-white hover:bg-[#183866] hover:!text-white",

  outline:
    "border border-[#10264A] bg-transparent !text-[#10264A] hover:border-(--brand-blue-accessible) hover:bg-[#EAF5FA] hover:!text-(--brand-blue-accessible)",
};

const sizes = {
  sm: "min-h-9 px-4 py-2 text-sm",
  md: "min-h-11 px-6 py-3 text-sm",
  lg: "min-h-12 px-7 py-3.5 text-base",
};

const pageSources = {
  "/": "Homepage",
  "/services": "Services Page",
  "/solutions": "Solutions Page",
  "/about": "About Page",
  "/contact": "Contact Page",
};

export default function CTAButton({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  showArrow = false,
  external = false,
  className = "",
  source,
  onClick,
  ...props
}) {
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const isContactLink =
    typeof to === "string" &&
    (
      to === "/contact" ||
      to.startsWith("/contact?") ||
      to.startsWith("/contact#") ||
      to === "/#contact" ||
      to === "#contact" ||
      to === "#contact-form"
    );

  const targetPath = isHomePage ? "/" : "/contact";
  const targetId = isHomePage ? "contact" : "contact-form";

  let destination = to;

  if (isContactLink) {
    const queryString =
      to.split("#")[0].split("?")[1] || "";

    const params = new URLSearchParams(queryString);

    if (!params.has("source")) {
      params.set(
        "source",
        source || pageSources[location.pathname] || "Website"
      );
    }

    const query = params.toString();

    destination = `${targetPath}?${query}#${targetId}`;
  }

  const styles = [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold",
    "transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]",
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    className,
  ].join(" ");

  function handleClick(event) {
    onClick?.(event);

    if (event.defaultPrevented) return;

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (!isContactLink) return;

    const currentDestination =
      location.pathname + location.search + location.hash;

    const targetElement =
      document.getElementById(targetId);

    if (
      currentDestination === destination &&
      targetElement
    ) {
      event.preventDefault();

      requestAnimationFrame(() => {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }

  const ArrowIcon =
    variant === "outline" ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      <span>{children}</span>

      {showArrow && (
        <ArrowIcon size={17} aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link
        to={destination}
        className={styles}
        onClick={handleClick}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={styles}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={styles}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}
