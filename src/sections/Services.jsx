import { Link } from "react-router-dom";

import {
  Workflow,
  MonitorSmartphone,
  Clapperboard,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

import ExpandableCard from "../components/ui/ExpandableCard";

const services = [
  {
    number: "01",
    icon: Workflow,
    category: "TECHNOLOGY & OPERATIONS",
    title: "Technology & Business Systems",
    description:
      "Bring together technology, connected systems, and intelligent workflows to support business operations and evolving requirements.",
    items: [
      "CRM & Business Systems",
      "Automation & AI",
      "Analytics & Optimization",
    ],
  },
  {
    number: "02",
    icon: MonitorSmartphone,
    category: "DEVELOPMENT & DESIGN",
    title: "Digital Development & Experiences",
    description:
      "Create practical digital experiences, platforms, and applications designed around your business objectives and customer needs.",
    items: [
      "Websites & Digital Platforms",
      "Custom Web Applications",
      "E-commerce Development",
    ],
  },
  {
    number: "03",
    icon: Clapperboard,
    category: "CREATIVE & COMMUNICATION",
    title: "Creative & Marketing Solutions",
    description:
      "Bring ideas to life, strengthen your digital presence, and communicate your brand through creative and marketing expertise.",
    items: [
      "Creative & Video Production",
      "Social Media & Marketing",
      "Content & Campaign Support",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-white py-12 md:py-32"
    >
      <div className="site-container">

        {/* Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-6">

          <div className="max-w-2xl">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              Our Capabilities
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-5xl">
              Diverse expertise.
              <br />
              <span className="text-[#038DCA]">
                Flexible possibilities.
              </span>
            </h2>

          </div>

          <p className="max-w-sm text-base leading-7 text-[#626B78]">
            We bring together technical, creative,
            and digital expertise to support different
            business needs, industries, and opportunities.
          </p>

        </div>

        {/* Capability Cards */}
        <div className="grid gap-3 md:grid-cols-3 md:gap-6">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 transition-all duration-300 md:p-8 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-md"
              >

                {/* Icon and Number */}
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 md:mb-4 md:block">

                  <div className="contents md:mb-7 md:flex md:items-start md:justify-between">

                    <div className="col-start-1 row-span-2 row-start-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA] transition-colors duration-300 md:h-14 md:w-14 md:group-hover:bg-[#038DCA] md:group-hover:text-white">

                      <Icon
                        size={26}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="h-5 w-5 md:h-6.5 md:w-6.5"
                      />

                    </div>

                    <span className="col-start-3 row-start-1 self-start text-xs font-medium text-(--brand-blue-accessible)">
                      {service.number}
                    </span>

                  </div>

                  {/* Category */}
                  {/* Category */}
                  <p className="col-start-2 row-start-1 mb-1 text-xs font-semibold uppercase tracking-wider text-(--brand-blue-accessible) md:mb-3">
                    {service.category}
                  </p>

                  {/* Title */}
                  <h3 className="col-span-2 col-start-2 row-start-2 text-base font-semibold leading-snug tracking-tight text-[#10264A] md:text-xl">
                    {service.title}
                  </h3>

                </div>

                <ExpandableCard
                  title={service.title}
                  className="md:flex md:flex-1 md:flex-col"
                  contentClassName="pt-3 md:flex! md:flex-1 md:flex-col md:pt-0"
                >
                  {/* Description */}
                  <p className="mb-4 text-sm leading-7 text-[#626B78] md:mb-7 md:flex-1">
                    {service.description}
                  </p>

                  {/* Example Capabilities */}
                  <div className="border-t border-[#E7E3DC] pt-4 md:pt-6">

                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#10264A]">
                      Featured Capabilities
                    </p>

                    <ul className="space-y-3">

                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-6 text-[#626B78]"
                        >

                          <Check
                            size={16}
                            strokeWidth={1.8}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[#038DCA]"
                          />

                          <span>{item}</span>

                        </li>
                      ))}

                    </ul>

                  </div>
                </ExpandableCard>

              </article>
            );
          })}

        </div>

        {/* Beyond Our Capabilities */}
        <div className="mt-6 rounded-2xl border border-[#038DCA]/15 bg-[#EAF5FA] p-4 md:mt-8 md:p-8">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-start md:gap-5">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#038DCA]">

              <Sparkles
                size={24}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </div>

            <div className="flex-1">

              <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#10264A]">
                More than what's listed.
              </h3>

              <p className="max-w-3xl text-sm leading-7 text-[#626B78]">
                These capabilities are a starting point,
                not a limitation. We welcome unique
                requirements, specialized projects,
                and opportunities that call for a
                different combination of expertise.
              </p>

            </div>

          </div>

        </div>

        {/* Explore Capabilities */}
        <div className="mt-6 flex justify-center md:mt-10">

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) transition-colors hover:text-(--brand-blue-accessible-hover) focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#038DCA]"
          >
            Explore Our Capabilities

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>
    </section>
  );
}
