import ExpandableCard from "../components/ui/ExpandableCard";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, goals, existing tools, and the challenges you want to solve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the project scope, outline the approach, and align on the expected deliverables.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop the solution, connect the necessary tools, and bring the planned workflows to life.",
  },
  {
    number: "04",
    title: "Test & Improve",
    description:
      "We test key functions, resolve issues, refine the experience, and prepare the solution for handoff.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="bg-white py-12 md:py-32"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-6 max-w-2xl md:mb-14">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
            How We Work
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-[#10264A] md:text-5xl">
            A clear process, from idea to implementation.
          </h2>
        </div>

        {/* Process Steps */}
        <div className="grid gap-4 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="border-t-2 border-[#038DCA] pt-4 md:pt-6"
            >
              <div className="flex items-center gap-3 md:block">
                {/* Step Number */}
                <p className="shrink-0 text-sm font-medium text-(--brand-blue-accessible) md:mb-8">
                  {step.number}
                </p>

                {/* Step Title */}
                <h3 className="text-xl font-semibold text-[#10264A] md:mb-3">
                  {step.title}
                </h3>
              </div>

              {/* Step Description */}
              <ExpandableCard title={step.title} contentClassName="pt-3 md:pt-0">
                <p className="text-sm leading-7 text-[#626B78]">
                  {step.description}
                </p>
              </ExpandableCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
