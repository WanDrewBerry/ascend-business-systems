
import {
  Target,
  Telescope,
  ShieldCheck,
  Lightbulb,
  Handshake,
  TrendingUp,
  RefreshCw,
  UsersRound,
} from "lucide-react";

import CTAButton from "../components/ui/CTAButton";
import ExpandableCard from "../components/ui/ExpandableCard";
import pedroPhoto from "../../pedro-angelo.webp";
import teamPhoto from "../../ascend-team.webp";

const coreValues = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We value honest communication, transparency, accountability, and responsible commitments in everything we do.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Practical Innovation",
    description:
      "We embrace technology and creative thinking to solve meaningful business challenges without unnecessary complexity.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Customer Focus",
    description:
      "We put our customers' goals, challenges, and unique business requirements at the center of every engagement.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "We believe in continuously learning, evolving, and improving the way we work and the solutions we deliver.",
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Adaptability",
    description:
      "We embrace different perspectives, changing requirements, and flexible approaches to meet diverse business needs.",
  },
  {
    number: "06",
    icon: UsersRound,
    title: "Collaboration",
    description:
      "We believe meaningful solutions come from working together and bringing the right people, ideas, and expertise into each engagement.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9F6]">

      {/* Hero */}
      <section className="pb-12 pt-12 md:pb-24 md:pt-28">
        <div className="site-container">

          <p className="mb-4 md:mb-5 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
            About Ascend
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-6xl">
            Built around businesses.{" "}
            <span className="text-[#038DCA]">
              Driven by possibilities.
            </span>
          </h1>

          <p className="mt-5 md:mt-7 max-w-3xl text-base leading-8 text-[#626B78] md:text-lg">
            Ascend Business Systems is a digital
            solutions partner that helps businesses
            overcome challenges, explore opportunities,
            and achieve their goals through technology,
            creativity, and practical expertise.
          </p>

          <p className="mt-4 max-w-3xl text-base leading-8 text-[#626B78] md:text-lg">
            We believe every business deserves solutions
            that reflect its unique needs, ambitions,
            and opportunities for growth.
          </p>

        </div>
      </section>

      {/* Who We Are */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          <div className="border-t border-[#E7E3DC] pt-6 md:pt-12">

            {/* Section Header */}
            <div className="mb-6 md:mb-10">

              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
                Who We Are
              </p>

              <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-4xl">
                More than a service provider.{" "}
                <span className="text-[#038DCA]">
                  A partner in your growth.
                </span>
              </h2>

            </div>

            {/* Image and Description */}
            <div className="grid items-start gap-5 md:grid-cols-2 md:gap-16">

              {/* Team Image */}
              <div className="overflow-hidden rounded-2xl border border-[#E7E3DC]">

                <img
                  src={teamPhoto}
                  alt="Business collaboration"
                  className="h-87.5 w-full object-cover object-top md:h-100 lg:h-120"
                  loading="lazy"
                  decoding="async"
                />

              </div>

              {/* Description */}
              <div className="space-y-3 md:space-y-5 text-base leading-8 text-[#626B78]">

                <p>
                  Ascend Business Systems was founded on
                  the belief that businesses should have
                  access to practical solutions without
                  being restricted by predefined services
                  or a one-size-fits-all approach.
                </p>

                <p>
                  We bring together business understanding,
                  technical knowledge, creative thinking,
                  and relevant expertise to explore
                  solutions that address different
                  challenges across industries.
                </p>

                <p>
                  Whether a business is looking to improve
                  its operations, strengthen its digital
                  presence, develop something new, or
                  address a unique requirement, our
                  approach begins with understanding
                  what matters most.
                </p>

                <p>
                  From there, we identify suitable
                  opportunities and explore the right
                  combination of capabilities, resources,
                  and expertise to support its objectives.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          <div className="grid gap-3 md:gap-6 md:grid-cols-2">

            {/* Mission */}
            <article className="h-full rounded-2xl border border-[#E7E3DC] bg-white p-4 md:p-10">

              <div className="flex items-start gap-3 md:block">
                <div className="flex h-10 w-10 shrink-0 md:mb-7 md:h-14 md:w-14 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA]">

                  <Target
                    size={27}
                    className="h-5 w-5 md:h-6.75 md:w-6.75"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 md:mb-3 text-xs font-semibold uppercase tracking-wider text-(--brand-blue-accessible)">
                    Our Mission
                  </p>

                  <h3 className="text-lg md:mb-5 md:text-2xl font-semibold tracking-tight text-[#10264A]">
                    Turn business needs into meaningful solutions.
                  </h3>
                </div>
              </div>

              <ExpandableCard title="Our Mission" contentClassName="pt-3 md:pt-0">
                <p className="text-base leading-8 text-[#626B78]">
                  To help businesses overcome challenges
                  and unlock opportunities through
                  accessible, adaptable, and practical
                  solutions that combine technology,
                  creativity, and the right expertise.
                </p>
              </ExpandableCard>

            </article>

            {/* Vision */}
            <article className="h-full rounded-2xl border border-[#E7E3DC] bg-white p-4 md:p-10">

              <div className="flex items-start gap-3 md:block">
                <div className="flex h-10 w-10 shrink-0 md:mb-7 md:h-14 md:w-14 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA]">

                  <Telescope
                    size={27}
                    className="h-5 w-5 md:h-6.75 md:w-6.75"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 md:mb-3 text-xs font-semibold uppercase tracking-wider text-(--brand-blue-accessible)">
                    Our Vision
                  </p>

                  <h3 className="text-lg md:mb-5 md:text-2xl font-semibold tracking-tight text-[#10264A]">
                    Grow together. Create greater possibilities.
                  </h3>
                </div>
              </div>

              <ExpandableCard title="Our Vision" contentClassName="pt-3 md:pt-0">
                <p className="text-base leading-8 text-[#626B78]">
                  To become a trusted solutions partner
                  that empowers businesses across
                  industries to adapt, innovate, and
                  achieve sustainable growth in an
                  ever-changing world.
                </p>
              </ExpandableCard>

            </article>

          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#E7E3DC] bg-white py-12 md:py-28">
        <div className="site-container">

          {/* Section Header */}
          <div className="mb-6 md:mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
              What We Believe In
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
              Principles that guide our work.
            </h2>

            <p className="mt-4 md:mt-5 text-base leading-8 text-[#626B78]">
              Our values shape how we understand
              challenges, build relationships,
              collaborate with others, and deliver
              meaningful solutions.
            </p>

          </div>

          {/* Core Value Cards */}
          <div className="grid gap-3 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {coreValues.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.number}
                  className="group flex h-full flex-col rounded-2xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 transition-all duration-300 md:hover:-translate-y-1 md:hover:border-[#038DCA]/40 md:hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8"
                >

                  <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[1fr_auto] md:items-start md:gap-0">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5FA] text-[#038DCA] transition-colors duration-300 group-hover:bg-[#038DCA] group-hover:text-white md:mb-7 md:h-12 md:w-12">

                      <Icon
                        size={24}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="h-5 w-5 md:h-6 md:w-6"
                      />

                    </div>

                    <span className="col-start-3 row-start-1 text-xs font-medium text-(--brand-blue-accessible) md:col-start-2">
                      {value.number}
                    </span>

                    <h3 className="col-start-2 row-start-1 text-lg font-semibold tracking-tight text-[#10264A] md:col-span-2 md:col-start-1 md:row-start-2 md:mb-3 md:text-xl">
                      {value.title}
                    </h3>

                  </div>

                  <ExpandableCard title={value.title} contentClassName="pt-3 md:pt-0">
                    <p className="text-sm leading-7 text-[#626B78]">
                      {value.description}
                    </p>
                  </ExpandableCard>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* Founder Section */}
      <section className="py-12 md:py-28">
        <div className="site-container">

          <div className="grid items-center gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

            {/* Portrait */}
            <div className="mx-auto w-full max-w-sm">

              <div className="aspect-3/4 overflow-hidden rounded-2xl border border-[#E7E3DC] bg-[#EAF5FA]">

                <img
                  src={pedroPhoto}
                  alt="Pedro Echeverría"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />

              </div>

            </div>

            {/* Founder Information */}
            <div>

              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
                Meet Our Founder
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-4xl">
                Pedro Echeverría
              </h2>

              {/* <p className="mt-3 text-base font-medium text-[#038DCA]">
                Founder
              </p> */}

              <div className="mt-5 md:mt-7 space-y-3 md:space-y-5 text-base leading-8 text-[#626B78]">

                <p>
                  With a professional background in enterprise softwares,
                  technical consulting, and digital developments, Pedro
                  founded Ascend Business Systems with a vision of
                  helping businesses turn their challenges and ideas
                  into practical solutions.
                </p>

                <p>
                  His experience across different industries and
                  professional roles has shaped an approach that
                  combines business understanding, technical knowledge,
                  communication, and practical problem-solving.
                </p>

                <p>
                  Through Ascend, his goal is to create a flexible
                  solutions partner where businesses can explore
                  opportunities, access relevant expertise, and find
                  support that aligns with their unique requirements.
                </p>

                <p>
                  He believes that meaningful progress begins with
                  understanding the people and businesses behind every
                  challenge, then bringing together the right ideas,
                  capabilities, and resources to move forward.
                </p>

              </div>

              <div className="mt-6 md:mt-8 border-t border-[#E7E3DC] pt-6">

                <p className="text-sm font-medium italic leading-7 text-[#10264A]">
                  Better systems. More room to grow.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Our Philosophy */}
      <section className="pb-12 md:pb-28">
        <div className="site-container">

          <div className="rounded-2xl border border-[#038DCA]/15 bg-[#EAF5FA] p-5 md:p-12">

            <div className="max-w-3xl">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-(--brand-blue-accessible)">
                Our Philosophy
              </p>

              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-4xl">
                We don't start with a service.{" "}
                <span className="text-[#038DCA]">
                  We start with your business.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-[#626B78]">
                We believe the right solution begins
                with understanding the right problem.
                Every business has its own challenges,
                goals, and opportunities, and our
                approach should reflect that.
              </p>

              <p className="mt-4 text-base leading-8 text-[#626B78]">
                Rather than fitting your needs into
                predefined offerings, we explore
                what makes sense for your business
                and assess how we can help you
                move forward.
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
                Let's build something meaningful.
              </h2>

              <p className="text-sm leading-7 text-white/75 md:text-base">
                Whether you're facing a business
                challenge, exploring a new opportunity,
                or looking for the right expertise,
                we'd love to understand your needs
                and explore how we can work together.
              </p>

            </div>

            <CTAButton
              to="/contact"
              source="About - Bottom CTA"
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
