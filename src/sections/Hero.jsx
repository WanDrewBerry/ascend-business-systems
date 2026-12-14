
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import CTAButton from "../components/ui/CTAButton";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#FAF9F6] py-12 md:pb-32 md:pt-32"
    >
      <div className="site-container">

        {/* Eyebrow */}
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible) md:mb-6">
          YOUR BUSINESS GROWTH &amp; DIGITAL SOLUTIONS PARTNER
        </p>

        {/* Headline */}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#10264A] sm:text-5xl md:text-7xl">
          Better systems.
          <br />
          More room to{" "}
          <span className="text-[#038DCA]">
            grow.
          </span>
        </h1>

        {/* Supporting Description */}
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#626B78] md:mt-7 md:text-lg md:leading-8">
          Ascend Business Systems helps businesses streamline operations,
          overcome challenges, and grow through CRM, workflow automation,
          AI solutions, website development, and creative digital services.
        </p>

        <p className="mt-3 max-w-3xl text-base leading-7 text-[#626B78] md:mt-4 md:text-lg md:leading-8">
          Whatever your industry or stage of growth,
          we start by understanding your needs and delivering
          solutions tailored to your business.
        </p>

        {/* Hero Actions */}
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-4">

          <CTAButton
            to="/contact"
            source="Homepage - Hero"
            variant="primary"
            size="md"
            showArrow
          >
            Discuss Your Needs
          </CTAButton>

          <Link
            to="/solutions"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9D5CC] bg-white px-6 py-3 text-sm font-semibold text-[#10264A] transition-all duration-200 hover:border-[#038DCA] hover:bg-[#EAF5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
          >
            Explore Solutions

            <ArrowUpRight
              size={17}
              aria-hidden="true"
            />

          </Link>

        </div>

        {/* Bottom Divider */}
        <div className="mt-8 border-t border-[#E7E3DC] pt-4 md:mt-20 md:pt-6">

          <p className="text-xs uppercase leading-6 tracking-[0.16em] text-[#626B78]">
            Technology · Creativity · Business Solutions
          </p>

        </div>

      </div>
    </section>
  );
}
