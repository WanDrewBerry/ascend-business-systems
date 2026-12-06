
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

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
