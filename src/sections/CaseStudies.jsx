import { Link } from "react-router-dom";

import {
  Settings,
  TrendingUp,
  HeartHandshake,
  RefreshCw,
  Lightbulb,
  Headset,
  ArrowUpRight,
} from "lucide-react";

import CTAButton from "../components/ui/CTAButton";
import ExpandableCard from "../components/ui/ExpandableCard";

const solutions = [
  {
    number: "01",
    icon: Settings,
    title: "Improve Business Operations",
    description:
      "Simplify everyday processes, reduce operational complexity, and create more efficient ways of working.",
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "Enable Business Growth",
    description:
      "Explore new opportunities, reach more customers, and develop solutions that support your business as it grows.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Enhance Customer Experiences",
    description:
      "Create more convenient, connected, and meaningful experiences that strengthen customer relationships.",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Transform & Modernize",
    description:
      "Improve existing systems, embrace suitable technologies, and adapt to evolving business needs.",
  },
  {
    number: "05",
    icon: Lightbulb,
    title: "Bring New Ideas to Life",
    description:
      "Turn business concepts, innovative ideas, and unique requirements into practical digital solutions.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Support & Improve",
    description:
      "Keep your business moving forward through ongoing support, continuous improvements, and adaptable solutions.",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="bg-[#FAF9F6] py-12 md:py-32"
    >
      <div className="site-container">

        {/* Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-6">

          <div className="max-w-2xl">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              Business Solutions
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-5xl">
              Different challenges.
              <br />
              <span className="text-[#038DCA]">
                New possibilities.
              </span>
            </h2>

          </div>

          <p className="max-w-sm text-base leading-7 text-[#626B78]">
            Every business is different. We explore
            practical solutions shaped around your
            challenges, goals, and opportunities,
            regardless of your industry.
          </p>

        </div>

        {/* Solution Cards */}
        <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">

          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.number}
                className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-white p-4 transition-all duration-300 md:p-8 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-md motion-reduce:transition-none motion-reduce:transform-none"
              >

                {/* Icon, Number and Title */}
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 md:block">
                  <div className="contents md:mb-7 md:flex md:items-start md:justify-between">

                    <div className="col-start-1 row-start-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA] transition-colors duration-300 md:h-14 md:w-14 md:group-hover:bg-[#038DCA] md:group-hover:text-white">

                      <Icon
                        size={26}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="h-5 w-5 md:h-6.5 md:w-6.5"
                      />

                    </div>

                    <span className="col-start-3 row-start-1 self-start text-xs font-medium text-(--brand-blue-accessible)">
                      {solution.number}
                    </span>

                  </div>

                  {/* Title */}
                  <h3 className="col-start-2 row-start-1 text-base font-semibold leading-snug tracking-tight text-[#10264A] md:mb-4 md:text-2xl">
                    {solution.title}
                  </h3>
                </div>

                {/* Description */}
                <ExpandableCard
                  title={solution.title}
                  className="flex-1"
                  contentClassName="pt-3 md:pt-0"
                >
                  <p className="text-sm leading-7 text-[#626B78]">
                    {solution.description}
                  </p>
                </ExpandableCard>

              </article>
            );
          })}

        </div>

        {/* Explore More Solutions */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center md:mt-10 md:gap-6">

          <p className="max-w-2xl text-sm leading-7 text-[#626B78]">
            These are just some of the possibilities.
            Our approach is shaped by your business
            objectives, not limited to predefined
            services or industries.
          </p>

          <Link
            to="/solutions"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
          >
            Explore Our Solutions

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </Link>

        </div>

        {/* Contact CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#10264A] p-5 md:mt-14 md:flex-row md:items-center md:gap-8 md:p-10">

          <div className="max-w-2xl">

            <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-white/60">
              Let's Explore the Possibilities
            </p>

            <h3 className="mb-4 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Your needs don't have to fit a category.
            </h3>

            <p className="text-sm leading-7 text-white/75 md:text-base">
              Whether you have a business challenge,
              a new idea, or a unique requirement,
              tell us what you want to achieve.
              Together, we can explore the right
              solution for your business.
            </p>

          </div>

          <CTAButton
            to="/contact"
            source="Homepage - Solutions in Action"
            variant="primary"
            size="md"
            showArrow
          >
            Discuss Your Needs
          </CTAButton>

        </div>

      </div>
    </section>
  );
}
