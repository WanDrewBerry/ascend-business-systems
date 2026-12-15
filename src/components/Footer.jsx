
import { Link } from "react-router-dom";
import { Globe, Mail } from "lucide-react";

const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms of Service", path: "/terms-of-service" },
];

const contacts = [
  { label: "General Inquiries", email: "contact@ascendbusinesssystems.com" },
  { label: "Sales & Partnerships", email: "sales@ascendbusinesssystems.com" },
  { label: "Customer Support", email: "support@ascendbusinesssystems.com" },
  { label: "Careers", email: "careers@ascendbusinesssystems.com" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ascendbusinesssystems/",
    icon: <path d="M12 0a12 12 0 0 0-1.88 23.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 12 0Z" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ascend-business-systems/",
    icon: (
      <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.5 3a2 2 0 1 0 0 4 2 2 0 1 0 0-4ZM3.75 9v11.5h3.5V9Zm5.75 0v11.5H13v-5.8c0-1.55.36-3.05 2.25-3.05 1.87 0 1.9 1.76 1.9 3.15v5.7h3.5v-6.4c0-3.15-.68-5.4-4.35-5.4-1.7 0-2.85.93-3.32 1.83V9Z" />
    ),
  },
];

export default function Footer() {
  const establishedYear = 2023;

  function handleHomeClick(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <footer className="bg-[#10264A] text-white">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-10 md:py-12 lg:gap-16 lg:py-14">
          <div className="min-w-0 max-w-md">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-80 md:gap-3"
              aria-label="Ascend Business Systems - Home"
            >
              <img
                src="/logo.webp"
                alt=""
                className="h-10 w-10 shrink-0 rounded-lg bg-[#FAF9F6] p-1 object-contain md:h-12 md:w-12"
              />

              <div className="flex flex-col items-start">
                <span className="text-base font-semibold tracking-[0.16em] text-white">
                  ASCEND
                </span>

                <span className="text-[10px] tracking-[0.2em] text-[#C3CEDD]">
                  BUSINESS SYSTEMS
                </span>
              </div>
            </Link>

            <p className="mt-4 text-base font-semibold leading-relaxed text-white md:mt-6">
              Better systems. More room to grow.
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#C3CEDD] md:mt-3">
              Your digital solutions partner, bringing together technology, creativity, and business expertise.
            </p>

            <p className="mt-3 text-xs font-medium tracking-widest text-[#C3CEDD] md:mt-5">
              EST. {establishedYear}
            </p>

            <section className="mt-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white md:gap-3">
                <Globe size={16} className="shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                Global Service Coverage
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C3CEDD]">
                Serving businesses across the United States and worldwide.
                <span className="block">Remote-first. Globally connected.</span>
              </p>
            </section>
          </div>

          <section
            aria-labelledby="footer-contact-heading"
            className="min-w-0"
          >
            <h2
              id="footer-contact-heading"
              className="mb-3 text-sm font-semibold tracking-wide text-white md:mb-4"
            >
              Get in Touch
            </h2>

            <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-1 md:gap-4 lg:grid-cols-2">
              {contacts.map(({ label, email }) => (
                <li key={email} className="min-w-0">
                  <a
                    href={`mailto:${email}`}
                    className="group flex min-h-11 items-start gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC] md:gap-3"
                  >
                    <Mail
                      size={16}
                      className="mt-1 shrink-0 text-[#7DD3FC]"
                      aria-hidden="true"
                    />

                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-white">
                        {label}
                      </span>

                      <span className="block break-all text-xs leading-6 text-[#C3CEDD] transition-colors group-hover:text-[#7DD3FC] group-hover:underline sm:text-sm">
                        {email}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <nav aria-labelledby="footer-social-heading" className="mt-5">
              <h2 id="footer-social-heading" className="text-sm font-semibold tracking-wide text-white">
                Connect with us
              </h2>
              <div className="flex flex-wrap gap-x-6">
                {socialLinks.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ascend Business Systems on ${label} (opens in a new tab)`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-[#C3CEDD] transition-colors hover:text-[#7DD3FC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC] md:gap-3"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-[#7DD3FC]" aria-hidden="true">
                      {icon}
                    </svg>
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          </section>
        </div>

        <div className="flex flex-col items-center justify-between gap-1 border-t border-white/15 py-3 md:gap-3 md:py-5 lg:flex-row lg:gap-6">
          <p className="text-center text-xs leading-relaxed text-[#C3CEDD] sm:text-sm lg:text-left">
            © {establishedYear} Ascend Business Systems. All rights reserved.
          </p>

          <nav aria-label="Legal navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:gap-x-4">
              {legalLinks.map((link, index) => (
                <li
                  key={link.path}
                  className="flex items-center gap-3 md:gap-4"
                >
                  {index > 0 && (
                    <span
                      className="h-3 w-px bg-white/25"
                      aria-hidden="true"
                    />
                  )}

                  <Link
                    to={link.path}
                    onClick={handleHomeClick}
                    className="inline-flex min-h-11 items-center rounded-sm text-xs text-[#C3CEDD] transition-colors duration-200 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC] sm:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
