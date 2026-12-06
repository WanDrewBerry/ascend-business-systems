import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Check,
  FolderKanban,
  Headset,
  Sparkles,
} from "lucide-react";

import CTAButton from "../components/ui/CTAButton";
import ExpandableCard from "../components/ui/ExpandableCard";
import { services } from "../data/services";

const engagementOptions = [
  {
    id: "project",
    icon: FolderKanban,
    label: "PROJECT-BASED",
    title: "Project Services",
    description:
      "For businesses looking to bring an idea to life, address a specific challenge, improve an existing solution, or complete a defined project.",
    features: [
      "Tailored project scope and deliverables",
      "Planning, design, and implementation",
      "Testing, delivery, and project handoff",
    ],
    cta: "Discuss a Project",
  },
  {
    id: "ongoing-support",
    icon: Headset,
    label: "ONGOING",
    title: "Ongoing Support",
    description:
      "For businesses that need continued expertise, assistance, and improvements across their digital systems, processes, and operations.",
    features: [
      "Continued assistance and troubleshooting",
      "Updates and continuous improvements",
      "Flexible support based on agreed requirements",
    ],
    cta: "Discuss Support",
  },
];

// Generate contact form links with inquiry information
function getInquiryLink({
  service,
  engagement,
  source,
} = {}) {
  const params = new URLSearchParams();

  if (service) {
    params.set("service", service);
  }

  if (engagement) {
    params.set("engagement", engagement);
  }

  if (source) {
    params.set("source", source);
  }

  const query = params.toString();

  return `/contact${query ? `?${query}` : ""}#contact-form`;
}

export default function ServicesPage() {
  return (
    <div className="bg-[#FAF9F6]">

      {/* Hero */}
      <section className="pb-12 pt-12 md:pb-24 md:pt-28">
        <div className="site-container">

          <p className="mb-4 md:mb-5 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
            Our Capabilities
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-6xl">
            Flexible expertise.{" "}
            <span className="text-[#038DCA]">
              Built around your needs.
            </span>
          </h1>

          <p className="mt-5 md:mt-7 max-w-3xl text-base leading-8 text-[#626B78] md:text-lg">
            We bring together technical, creative, and
            digital expertise to support businesses
            across different industries, requirements,
            and stages of growth.
          </p>

          <p className="mt-4 max-w-3xl text-base leading-8 text-[#626B78]">
            Whether you need a specific service, a
            combination of capabilities, or a completely
            tailored solution, our approach starts with
            understanding what your business needs.
          </p>

          <CTAButton
            to={getInquiryLink({
              source: "Services - Hero",
            })}
            variant="primary"
            size="md"
            showArrow
            className="mt-6 md:mt-8"
          >
            Discuss Your Needs
          </CTAButton>

        </div>
      </section>

      {/* Core Capabilities */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          {/* Section Header */}
          <div className="mb-6 md:mb-12 border-t border-[#E7E3DC] pt-6 md:pt-12">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              Areas of Expertise
            </p>

            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
              A foundation for what's possible.
            </h2>

            <p className="mt-4 md:mt-5 max-w-3xl text-base leading-8 text-[#626B78]">
              Explore some of our core capabilities
              and the types of services we can bring
              together to support your business.
              Each engagement can be tailored to
              your objectives, requirements, and
              available resources.
            </p>

          </div>

          {/* Capability Cards */}
          <div className="grid gap-3 md:gap-6 md:grid-cols-2">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-white p-4 transition-all duration-300 motion-reduce:transition-none md:p-9 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-md"
                >

                  {/* Icon and Number */}
                  <div className="mb-3 flex items-center justify-between md:mb-7 md:items-start">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl md:h-14 md:w-14 bg-[#EAF5FA] text-[#038DCA] transition-colors duration-300 group-hover:bg-[#038DCA] group-hover:text-white">

                      <Icon
                        size={26}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </div>

                    <span className="text-xs font-medium text-(--brand-blue-accessible)">
                      {service.number}
                    </span>

                  </div>

                  {/* Category */}
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-(--brand-blue-accessible) md:mb-3">
                    {service.category}
                  </p>

                  {/* Title */}
                  <h3 className="mb-1 text-lg font-semibold tracking-tight text-[#10264A] md:mb-4 md:text-2xl">
                    {service.title}
                  </h3>

                  <ExpandableCard
                    title={service.title}
                    className="md:flex md:flex-1 md:flex-col"
                    contentClassName="md:flex md:flex-1 md:flex-col"
                  >
                      {/* Description */}
                      <p className="mb-4 text-sm md:mb-7 leading-7 text-[#626B78]">
                        {service.description}
                      </p>

                      {/* Example Services */}
                      <div className="mb-4 flex-1 md:mb-8">

                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#10264A]">
                          Examples of Services
                        </h4>

                        <ul className="grid gap-3 sm:grid-cols-2">

                          {service.offerings.map((offering) => (
                            <li
                              key={offering}
                              className="flex items-start gap-2 text-sm leading-6 text-[#626B78]"
                            >

                              <Check
                                size={16}
                                strokeWidth={1.8}
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-[#038DCA]"
                              />

                              <span>{offering}</span>

                            </li>
                          ))}

                        </ul>

                      </div>
                  </ExpandableCard>

                  {/* Capability Inquiry */}
                  <div className="mt-2 border-t border-[#E7E3DC] pt-3 md:mt-0 md:pt-6">

                    <Link
                      to={getInquiryLink({
                        service: service.id,
                        source: `Services - ${service.category}`,
                      })}
                      aria-label={`Discuss your requirements for ${service.category}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
                    >

                      Discuss Your Requirements

                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />

                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

          {/* Scope Note */}
          <p className="mt-6 md:mt-8 max-w-3xl text-sm leading-7 text-[#626B78]">
            The capabilities and services shown above
            are examples of how we can support your
            business. They can be combined, customized,
            or extended depending on your requirements
            and the expertise needed for your project.
          </p>

          {/* Beyond Core Capabilities */}
          <div className="mt-6 md:mt-14 rounded-2xl border border-[#038DCA]/15 bg-[#EAF5FA] p-5 md:p-12">

            <div className="grid items-center gap-5 md:gap-8 md:grid-cols-[1fr_auto]">

              <div className="max-w-3xl">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#038DCA]">

                  <Sparkles
                    size={27}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-(--brand-blue-accessible)">
                  Beyond Our Core Capabilities
                </p>

                <h2 className="mb-4 md:mb-5 text-2xl font-semibold tracking-tight text-[#10264A] md:text-3xl">
                  Looking for something different?
                </h2>

                <p className="text-base leading-8 text-[#626B78]">
                  Your requirements don't need to match
                  our listed services. We welcome unique
                  projects, specialized requirements,
                  and opportunities that require a
                  different combination of expertise.
                </p>

                <p className="mt-4 text-sm leading-7 text-[#626B78]">
                  Tell us what you're looking to achieve.
                  We'll explore the possibilities, assess
                  your requirements, and identify the
                  expertise needed to move forward.
                </p>

              </div>

              <CTAButton
                to={getInquiryLink({
                  service: "other",
                  source: "Services - Custom Requirement",
                })}
                variant="primary"
                size="md"
                showArrow
              >
                Discuss a Custom Requirement
              </CTAButton>

            </div>

          </div>

        </div>
      </section>

      {/* Engagement Options */}
      <section className="border-y border-[#E7E3DC] bg-white py-12 md:py-28">
        <div className="site-container">

          {/* Section Header */}
          <div className="mb-6 md:mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              How We Work With You
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
              Flexible ways to work together.
            </h2>

            <p className="mt-4 md:mt-5 text-base leading-8 text-[#626B78]">
              Every business has different needs.
              Whether you're looking for help with
              a specific project or a longer-term
              working relationship, we can explore
              an arrangement that fits your objectives.
            </p>

          </div>

          {/* Engagement Cards */}
          <div className="grid gap-3 md:gap-6 md:grid-cols-2">

            {engagementOptions.map((option) => {
              const Icon = option.icon;

              return (
                <article
                  key={option.id}
                  className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 transition-all duration-300 motion-reduce:transition-none md:p-9 md:hover:border-[#038DCA]/40 md:hover:shadow-sm"
                >

                  {/* Icon */}
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl md:mb-7 md:h-14 md:w-14 bg-[#EAF5FA] text-[#038DCA]">

                    <Icon
                      size={26}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                  {/* Engagement Label */}
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-(--brand-blue-accessible) md:mb-3">
                    {option.label}
                  </p>

                  {/* Title */}
                  <h3 className="mb-1 text-lg font-semibold tracking-tight text-[#10264A] md:mb-4 md:text-2xl">
                    {option.title}
                  </h3>

                  <ExpandableCard
                    title={option.title}
                    className="md:flex md:flex-1 md:flex-col"
                    contentClassName="md:flex md:flex-1 md:flex-col"
                  >
                      {/* Description */}
                      <p className="mb-4 text-sm md:mb-7 leading-7 text-[#626B78]">
                        {option.description}
                      </p>

                      {/* Features */}
                      <ul className="mb-4 flex-1 md:mb-8 space-y-3">

                        {option.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm leading-6 text-[#10264A]"
                          >

                            <Check
                              size={17}
                              strokeWidth={1.8}
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-[#038DCA]"
                            />

                            <span>{feature}</span>

                          </li>
                        ))}

                      </ul>
                  </ExpandableCard>

                  {/* Engagement Inquiry */}
                  <div className="mt-2 border-t border-[#E7E3DC] pt-3 md:mt-0 md:pt-6">

                    <Link
                      to={getInquiryLink({
                        service:
                          option.id === "ongoing-support"
                            ? "technical-ongoing-support"
                            : undefined,
                        engagement: option.id,
                        source: `Services - ${option.title}`,
                      })}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
                    >

                      {option.cta}

                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />

                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

          {/* Engagement Note */}
          <p className="mt-6 md:mt-8 max-w-3xl text-sm leading-7 text-[#626B78]">
            Not every engagement needs to follow a
            standard arrangement. We can discuss
            flexible scopes, combined requirements,
            and different working arrangements based
            on your business needs.
          </p>

        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 md:py-28">
        <div className="site-container">

          <div className="flex flex-col items-start justify-between gap-5 md:gap-8 rounded-2xl bg-[#10264A] p-5 md:flex-row md:items-center md:p-12">

            <div className="max-w-2xl">

              <h2 className="mb-4 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Let's find the right expertise for your business.
              </h2>

              <p className="text-sm leading-7 text-white/75 md:text-base">
                You don't need to know exactly which
                service or technology you need.
                Share your goals, challenges, or ideas,
                and we'll explore how we can work
                together.
              </p>

            </div>

            <CTAButton
              to={getInquiryLink({
                source: "Services - Bottom CTA",
              })}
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