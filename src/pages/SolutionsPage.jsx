import {
  Settings,
  TrendingUp,
  HeartHandshake,
  RefreshCw,
  Lightbulb,
  Headset,
  Building2,
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Utensils,
  BriefcaseBusiness,
  Rocket,
  Megaphone,
  Globe,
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
      "Make everyday operations more efficient, organized, and manageable through solutions that address your business's unique processes and challenges.",
    examples: [
      "Simplifying internal processes",
      "Reducing repetitive and manual work",
      "Improving team productivity",
      "Organizing business information",
    ],
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "Enable Business Growth",
    description:
      "Create opportunities for your business to reach new customers, expand its capabilities, and adapt to increasing demands.",
    examples: [
      "Reaching new markets and audiences",
      "Improving customer acquisition",
      "Supporting business expansion",
      "Developing new revenue opportunities",
    ],
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Enhance Customer Experiences",
    description:
      "Create more convenient, connected, and meaningful experiences that help businesses build stronger relationships with their customers.",
    examples: [
      "Improving customer journeys",
      "Simplifying customer interactions",
      "Enhancing communication and engagement",
      "Creating accessible digital experiences",
    ],
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Transform & Modernize",
    description:
      "Help your business adapt to changing needs by improving existing processes, adopting suitable technologies, and exploring better ways of working.",
    examples: [
      "Modernizing outdated systems",
      "Connecting disconnected processes",
      "Adopting new digital technologies",
      "Improving access to business information",
    ],
  },
  {
    number: "05",
    icon: Lightbulb,
    title: "Bring New Ideas to Life",
    description:
      "Explore possibilities and turn business concepts, innovative ideas, and unique requirements into practical solutions.",
    examples: [
      "Exploring new business concepts",
      "Developing digital products",
      "Creating tailored business solutions",
      "Testing and validating new ideas",
    ],
  },
  {
    number: "06",
    icon: Headset,
    title: "Support & Improve",
    description:
      "Keep your business moving forward through ongoing improvements, technical support, and solutions that evolve alongside your needs.",
    examples: [
      "Supporting existing digital systems",
      "Resolving operational challenges",
      "Improving performance and usability",
      "Adapting solutions to changing needs",
    ],
  },
];

const industries = [
  {
    icon: Building2,
    name: "Real Estate",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
  },
  {
    icon: ShoppingBag,
    name: "Retail & E-commerce",
  },
  {
    icon: GraduationCap,
    name: "Education",
  },
  {
    icon: Utensils,
    name: "Food & Hospitality",
  },
  {
    icon: BriefcaseBusiness,
    name: "Professional Services",
  },
  {
    icon: Rocket,
    name: "Startups",
  },
  {
    icon: Megaphone,
    name: "Agencies",
  },
  {
    icon: Globe,
    name: "And Beyond",
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-[#FAF9F6]">

      {/* Hero */}
      <section className="pb-12 pt-12 md:pb-24 md:pt-28">
        <div className="site-container">

          <p className="mb-4 md:mb-5 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
            Business Solutions
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-6xl">
            Different challenges.{" "}
            <span className="text-[#038DCA]">
              New possibilities.
            </span>
          </h1>

          <p className="mt-5 md:mt-7 max-w-3xl text-base leading-8 text-[#626B78] md:text-lg">
            Every business is different. We explore
            practical, tailored solutions that address
            your challenges, support your goals, and
            create opportunities for growth.
          </p>

          <p className="mt-4 max-w-3xl text-base leading-8 text-[#626B78]">
            Regardless of your industry, business model,
            or stage of growth, our approach begins with
            understanding what you want to achieve.
          </p>

          <CTAButton
            to="/contact"
            source="Solutions - Hero"
            variant="primary"
            size="md"
            showArrow
            className="mt-6 md:mt-8"
          >
            Discuss Your Needs
          </CTAButton>

        </div>
      </section>

      {/* Business Solutions */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          {/* Section Header */}
          <div className="mb-6 md:mb-12 border-t border-[#E7E3DC] pt-6 md:pt-12">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              What We Can Help You Achieve
            </p>

            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
              Solutions built around your business.
            </h2>

            <p className="mt-4 md:mt-5 max-w-3xl text-base leading-8 text-[#626B78]">
              From everyday operational challenges to
              ambitious new ideas, we explore solutions
              based on your objectives rather than
              limiting your needs to predefined services.
            </p>

          </div>

          {/* Solution Cards */}
          <div className="grid gap-3 md:grid-cols-2 md:gap-6">

            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <article
                  key={solution.number}
                  className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-white p-4 transition-all duration-300 motion-reduce:transition-none md:p-9 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-md"
                >

                  {/* Icon, Number and Title */}
                  <div className="flex items-center gap-3 md:block">
                    <div className="flex shrink-0 items-start justify-between md:mb-7">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA] transition-colors duration-300 group-hover:bg-[#038DCA] group-hover:text-white md:h-14 md:w-14">

                        <Icon
                          size={27}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="h-5 w-5 md:h-6.75 md:w-6.75"
                        />

                      </div>

                      <span className="hidden text-xs font-medium text-(--brand-blue-accessible) md:inline">
                        {solution.number}
                      </span>

                    </div>

                    {/* Title */}
                    <h3 className="flex-1 text-base font-semibold tracking-tight text-[#10264A] md:mb-4 md:text-2xl">
                      {solution.title}
                    </h3>

                    <span className="shrink-0 text-xs font-medium text-(--brand-blue-accessible) md:hidden">
                      {solution.number}
                    </span>
                  </div>

                  <ExpandableCard
                    title={solution.title}
                    className="md:flex md:flex-1 md:flex-col"
                    contentClassName="mt-3 md:mt-0 md:flex! md:flex-1 md:flex-col"
                  >
                    {/* Description */}
                    <p className="text-sm leading-7 text-[#626B78] md:text-base">
                      {solution.description}
                    </p>

                    {/* Illustrative Business Needs */}
                    <div className="mt-auto">

                      <div className="mt-5 md:mt-7 border-t border-[#E7E3DC] pt-6">

                        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#10264A]">
                          Examples of Business Needs
                        </p>

                        <ul className="space-y-3">

                          {solution.examples.map((example) => (
                            <li
                              key={example}
                              className="flex items-start gap-3 text-sm leading-6 text-[#626B78]"
                            >

                              <ArrowUpRight
                                size={16}
                                strokeWidth={1.8}
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-[#038DCA]"
                              />

                              <span>{example}</span>

                            </li>
                          ))}

                        </ul>

                      </div>

                    </div>

                  </ExpandableCard>

                </article>
              );
            })}

          </div>

          {/* Scope Note */}
          <p className="mt-6 md:mt-8 max-w-3xl text-sm leading-7 text-[#626B78]">
            These are just some of the possibilities.
            Every engagement is shaped by your business
            objectives, requirements, and the expertise
            needed to deliver a suitable solution.
          </p>

        </div>
      </section>

      {/* Industries */}
      <section className="border-y border-[#E7E3DC] bg-white py-12 md:py-28">
        <div className="site-container">

          <div className="mb-6 md:mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              Across Industries
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
              Your industry. Your challenges. Your solution.
            </h2>

            <p className="mt-4 md:mt-5 text-base leading-8 text-[#626B78]">
              Different industries face different
              challenges. Our approach is adaptable to
              a wide range of businesses, industries,
              and operational needs.
            </p>

            <p className="mt-4 text-base leading-8 text-[#626B78]">
              We focus on understanding how your business
              works and exploring solutions that make
              sense for your specific circumstances.
            </p>

          </div>

          {/* Industry Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:gap-6">

            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.name}
                  className="group flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] p-3 text-center transition-all duration-300 motion-reduce:transition-none md:min-h-36 md:gap-4 md:p-5 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-sm"
                >

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5FA] md:h-12 md:w-12 text-[#038DCA] transition-colors duration-300 group-hover:bg-[#038DCA] group-hover:text-white">

                    <Icon
                      size={24}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="text-sm font-semibold text-[#10264A]">
                    {industry.name}
                  </h3>

                </article>
              );
            })}

          </div>

          <p className="mt-6 md:mt-8 text-center text-sm leading-7 text-[#626B78]">
            These industries represent potential areas of
            engagement, not the limits of what we can
            explore together.
          </p>

        </div>
      </section>

      {/* Our Approach */}
      <section className="py-12 md:py-28">
        <div className="site-container">

          <div className="grid gap-5 md:grid-cols-2 md:gap-16">

            <div>

              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
                Our Approach
              </p>

              <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-4xl">
                We don't start with a service.{" "}
                <span className="text-[#038DCA]">
                  We start with your business.
                </span>
              </h2>

            </div>

            <div className="space-y-3 md:space-y-5 text-base leading-8 text-[#626B78]">

              <p>
                We believe that effective solutions begin
                with understanding the problem, not simply
                choosing a technology or service.
              </p>

              <p>
                Whether you have a clearly defined
                requirement, an early-stage idea, or a
                challenge you are still trying to
                understand, we take the time to explore
                your needs and identify suitable
                opportunities.
              </p>

              <p>
                By bringing together the right combination
                of expertise, technology, and creative
                thinking, we aim to develop practical
                solutions that align with your business
                goals and available resources.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Contact CTA */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          <div className="flex flex-col items-start justify-between gap-5 md:gap-8 rounded-2xl bg-[#10264A] p-5 md:flex-row md:items-center md:p-12">

            <div className="max-w-2xl">

              <h2 className="mb-4 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Your needs don't have to fit a category.
              </h2>

              <p className="text-sm leading-7 text-white/75 md:text-base">
                Have a unique challenge, a new idea, or
                a specific requirement? Tell us what you
                want to achieve, and we'll explore the
                possibilities together.
              </p>

            </div>

            <CTAButton
              to="/contact"
              source="Solutions - Bottom CTA"
              variant="primary"
              size="md"
              showArrow
            >
              Let's Talk
            </CTAButton>

          </div>

        </div>
      </section>

    </div>
  );
}