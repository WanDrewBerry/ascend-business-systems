import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#FAF9F6] py-12 md:py-32"
    >
      <div className="site-container">
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Section Introduction */}
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              About Ascend
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-5xl">
              Technology should make business simpler,
              not more complicated.
            </h2>
          </div>

          {/* Right: About Description */}
          <div>
            <div className="space-y-3 text-[15px] leading-7 text-[#626B78] md:space-y-5 md:leading-8">
              <p>
                Ascend Business Systems is built around a
                straightforward idea: digital solutions
                should solve real business problems and
                make everyday work easier.
              </p>

              <p>
                We take a practical, business-first
                approach by understanding the challenge,
                identifying what matters, and developing
                solutions that fit the way a business
                operates.
              </p>

              <p>
                Our focus is on clear communication,
                thoughtful implementation, and technology
                that businesses can confidently use.
              </p>
            </div>

            {/* About Page Link */}
            <div className="mt-6 md:mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
              >
                Learn More About Ascend

                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
