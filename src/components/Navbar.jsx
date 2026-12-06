
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import CTAButton from "./ui/CTAButton";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

const pageNames = {
  "/": "Homepage",
  "/services": "Services",
  "/solutions": "Solutions",
  "/about": "About",
  "/careers": "Careers",
  "/contact": "Contact",
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const currentPage =
    pageNames[location.pathname] || "Website";

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (event) => {
    closeMenu();

    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    // Scroll to top for regular navigation links
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 px-3 pt-2 backdrop-blur md:px-5 md:pt-4">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between rounded-xl border border-[#E7E3DC] bg-white/90 px-3 py-2 md:rounded-2xl md:px-5 md:py-4"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={handleNavigation}
          aria-label="Ascend Business Systems - Home"
          className="flex shrink-0 items-center gap-2 md:gap-3"
        >
          <img
            src="/logo.webp"
            alt=""
            className="h-10 w-10 shrink-0 object-contain md:h-12 md:w-12"
          />

          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-[0.16em] text-[#10264A] md:text-[19px]">
              ASCEND
            </span>

            <span className="text-[9px] tracking-[0.18em] text-[#626B78] md:text-[10px]">
              BUSINESS SYSTEMS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              onClick={handleNavigation}
              className={({ isActive }) =>
                `relative py-2 text-[15px] font-medium transition-colors duration-200 ${isActive
                  ? "text-(--brand-blue-accessible)!"
                  : "text-[#626B78]! hover:text-(--brand-blue-accessible)!"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}

                  {/* Active Page Underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#038DCA] transition-all duration-200 ${isActive ? "w-full" : "w-0"
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          {/* Desktop CTA */}
          <CTAButton
            to="/contact"
            source={`${currentPage} - Desktop Navbar`}
            variant="secondary"
            size="md"
            className="rounded-full px-6"
            onClick={closeMenu}
          >
            Let's Talk
          </CTAButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          onClick={() => setMenuOpen((open) => !open)}
          className="min-h-11 shrink-0 rounded-lg border border-[#E7E3DC] bg-white px-3 py-2 text-sm font-medium text-[#10264A] transition-colors hover:border-[#038DCA] md:text-[15px] lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="mt-2 flex max-h-[calc(100dvh-6rem)] w-full flex-col gap-1 overflow-y-auto border-t border-[#E7E3DC] pt-2 md:mt-4 md:pt-4 lg:hidden"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                onClick={handleNavigation}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm transition-colors md:py-3 md:text-[15px] ${isActive
                    ? "bg-[#EAF5FA] font-semibold text-(--brand-blue-accessible)!"
                    : "text-[#626B78]! hover:bg-[#EAF5FA] hover:text-(--brand-blue-accessible)!"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Mobile CTA */}
            <CTAButton
              to="/contact"
              source={`${currentPage} - Mobile Navbar`}
              variant="secondary"
              size="md"
              className="mt-2 min-h-11 w-full shrink-0 rounded-full md:mt-3"
              onClick={closeMenu}
            >
              Let's Talk
            </CTAButton>
          </div>
        )}
      </nav>
    </header>
  );
}
