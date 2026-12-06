
import { Link } from "react-router-dom";
import { FileText, ArrowUpRight } from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Welcome to Ascend Business Systems. These Terms of Service govern your access to and use of our website and its available features.",
      "By accessing or using our website, you agree to these terms to the extent permitted by applicable law.",
      "Specific business engagements and professional services may be subject to separate written proposals, contracts, or service agreements.",
    ],
  },
  {
    id: "website-usage",
    title: "Website Usage",
    paragraphs: [
      "Our website is intended to provide information about our business, capabilities, and potential solutions.",
      "When using our website, you agree not to:",
    ],
    items: [
      "Use the website for unlawful or fraudulent activities",
      "Submit false, misleading, or unauthorized information",
      "Attempt to gain unauthorized access to our systems",
      "Distribute malicious software or harmful content",
      "Interfere with the security or availability of the website",
      "Misrepresent your identity or business affiliation",
    ],
  },
  {
    id: "services-and-capabilities",
    title: "Services and Capabilities",
    paragraphs: [
      "Ascend Business Systems explores and provides digital solutions tailored to different business needs, challenges, and opportunities.",
      "The capabilities and solutions presented on our website are illustrative and do not constitute an exhaustive list of available services.",
      "Service availability, feasibility, deliverables, timelines, and required resources are assessed individually based on the nature and requirements of each engagement.",
      "We may work with independent specialists, contractors, and technology providers where appropriate to support an agreed business engagement.",
    ],
  },
  {
    id: "business-inquiries",
    title: "Business Inquiries",
    paragraphs: [
      "Submitting an inquiry through our website does not establish a contractual relationship or create an obligation for either party to proceed with a project.",
      "Information provided during an inquiry may be used to evaluate requirements, explore suitable solutions, and prepare potential recommendations or proposals.",
      "We may request additional information before determining whether a proposed engagement is feasible.",
    ],
  },
  {
    id: "proposals-and-agreements",
    title: "Proposals and Agreements",
    paragraphs: [
      "Professional services and project engagements are subject to mutually agreed terms, which may be documented through proposals, quotations, statements of work, or separate service agreements.",
      "These agreements may establish the following:",
    ],
    items: [
      "Project objectives and scope of work",
      "Deliverables and acceptance criteria",
      "Estimated timelines and milestones",
      "Responsibilities of each party",
      "Pricing and payment arrangements",
      "Revision and change request procedures",
      "Support and maintenance arrangements",
      "Termination and cancellation conditions",
    ],
    closing:
      "Where a separate written agreement conflicts with these general website terms, the applicable written agreement will govern the specific engagement, subject to applicable law.",
  },
  {
    id: "pricing-and-payments",
    title: "Pricing and Payments",
    paragraphs: [
      "Pricing is determined based on the specific requirements, complexity, resources, and scope of each engagement.",
      "Any applicable fees, payment schedules, deposits, cancellation conditions, and refund arrangements will be communicated through the relevant proposal or service agreement.",
      "Third-party subscriptions, software licenses, hosting services, and other external costs may be charged separately where agreed.",
      "Changes to an approved project scope may require adjustments to pricing, timelines, or deliverables, subject to mutual agreement.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "Unless otherwise indicated, original website content, branding, graphics, written materials, and design elements owned by Ascend Business Systems are protected by applicable intellectual property laws.",
      "Third-party trademarks, software, and other materials remain the property of their respective owners.",
      "Ownership, licensing, usage rights, and transfer of intellectual property created during a client engagement will be determined by the applicable written agreement.",
      "Nothing in these terms automatically transfers ownership of project deliverables, source code, pre-existing materials, or third-party intellectual property.",
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality and Privacy",
    paragraphs: [
      "We recognize the importance of protecting confidential business information shared during inquiries and professional engagements.",
      "Confidentiality obligations relating to specific projects may be established through separate agreements, including non-disclosure agreements where appropriate.",
      "Visitors should avoid submitting passwords, financial account details, trade secrets, or sensitive personal information through our general website inquiry form.",
      "Personal information collected through our website is handled in accordance with our Privacy Policy and applicable data protection requirements.",
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    paragraphs: [
      "Our website and business solutions may involve third-party software, applications, hosting platforms, integrations, and technology providers.",
      "Such services may be subject to their own terms, privacy policies, licensing requirements, pricing, and availability.",
      "Responsibilities relating to third-party services used in a client project will be determined by the applicable service agreement and relevant laws.",
    ],
  },
  {
    id: "website-availability",
    title: "Website Availability and Information",
    paragraphs: [
      "We aim to maintain accurate and relevant information on our website. However, website content may be updated, corrected, or modified as our business evolves.",
      "Information presented on our website is provided for general informational purposes and does not constitute a binding service offer or guarantee of specific business outcomes.",
      "Website availability may occasionally be affected by maintenance, technical issues, or circumstances outside our reasonable control.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Ascend Business Systems is not responsible for losses arising solely from unauthorized use of the website, reliance on general informational content, or interruptions outside our reasonable control.",
      "Liability relating to specific professional services and project engagements will be governed by the applicable written agreement and relevant laws.",
      "Nothing in these terms excludes or limits liability, remedies, or consumer rights that cannot lawfully be excluded or limited.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    paragraphs: [
      "These general website terms are governed by the applicable laws of the Republic of the Philippines, subject to any mandatory legal protections that apply to the visitor.",
      "Any specific governing law, jurisdiction, or dispute resolution arrangements for professional engagements may be established in the relevant written agreement.",
      "Where appropriate, parties are encouraged to resolve concerns through good-faith communication before pursuing formal dispute resolution.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "Changes to These Terms",
    paragraphs: [
      "We may update these Terms of Service to reflect changes in our website, business operations, or applicable legal requirements.",
      "Updated terms will be published on this page. Where required, appropriate notice will be provided.",
      "Changes to these website terms do not automatically modify existing written client agreements.",
    ],
  },
];

export default function TermsOfServicePage() {
  const contactSectionNumber = String(
    sections.length + 1
  ).padStart(2, "0");

  function scrollToSection(event, sectionId) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      section.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  return (
    <div className="bg-[#FAF9F6]">

      {/* Hero Section */}
      <section className="border-b border-[#E7E3DC] py-12 sm:py-20 lg:py-24">
        <div className="site-container">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E3DC] bg-white px-4 py-2">
            <FileText
              size={16}
              className="text-[#038DCA]"
              aria-hidden="true"
            />

            <span className="text-xs font-semibold uppercase tracking-widest text-[#10264A]">
              Legal &amp; Agreements
            </span>
          </div>

          <h1 className="mt-4 sm:mt-6 text-4xl font-semibold tracking-tight text-[#10264A] sm:text-5xl lg:text-6xl">
            Terms of Service
          </h1>

          <p className="mt-4 sm:mt-5 max-w-2xl text-base leading-relaxed text-[#626B78] sm:text-lg">
            Clear expectations and responsible business
            practices form the foundation of how we work
            and collaborate.
          </p>

          {/* Add the actual effective date before publication. */}
          <p className="mt-4 sm:mt-6 text-sm text-[#626B78]">
            Ascend Business Systems
          </p>

        </div>
      </section>

      {/* Terms Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="site-container">

          <div className="grid min-w-0 grid-cols-1 items-start gap-6 md:gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">

            {/* Table of Contents */}
            <aside className="rounded-2xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 sm:p-6 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">

              <h2 className="text-sm font-semibold uppercase tracking-widest text-[#10264A]">
                Contents
              </h2>

              <nav
                aria-label="Terms of Service contents"
                className="mt-4 sm:mt-5"
              >
                <ol className="space-y-1">

                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) =>
                          scrollToSection(event, section.id)
                        }
                        className="flex min-h-10 items-start gap-3 rounded-lg px-2 py-2 text-sm leading-relaxed text-[#626B78] transition-colors hover:bg-[#EAF5FA] hover:text-(--brand-blue-accessible-hover)"
                      >
                        <span className="shrink-0 text-xs font-semibold text-(--brand-blue-accessible)">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}

                  <li>
                    <a
                      href="#contact-information"
                      onClick={(event) =>
                        scrollToSection(
                          event,
                          "contact-information"
                        )
                      }
                      className="flex min-h-10 items-start gap-3 rounded-lg px-2 py-2 text-sm leading-relaxed text-[#626B78] transition-colors hover:bg-[#EAF5FA] hover:text-(--brand-blue-accessible-hover)"
                    >
                      <span className="shrink-0 text-xs font-semibold text-(--brand-blue-accessible)">
                        {contactSectionNumber}
                      </span>

                      <span>Contact Information</span>
                    </a>
                  </li>

                </ol>
              </nav>

            </aside>

            {/* Terms Sections */}
            <article className="min-w-0">

              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-[#E7E3DC] py-8 first:pt-0"
                >
                  <div className="flex items-start gap-3 sm:gap-4">

                    <span className="mt-1 shrink-0 text-sm font-semibold text-(--brand-blue-accessible)">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">

                      <h2 className="text-xl font-semibold tracking-tight text-[#10264A] sm:text-2xl">
                        {section.title}
                      </h2>

                      <div className="mt-4 space-y-4 text-sm leading-7 text-[#626B78] sm:text-base">

                        {section.paragraphs.map(
                          (paragraph, paragraphIndex) => (
                            <p key={paragraphIndex}>
                              {paragraph}
                            </p>
                          )
                        )}

                        {section.items && (
                          <ul className="space-y-2">
                            {section.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3"
                              >
                                <span
                                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#038DCA]"
                                  aria-hidden="true"
                                />

                                <span className="min-w-0">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.closing && (
                          <p>{section.closing}</p>
                        )}

                        {section.id === "confidentiality" && (
                          <Link
                            to="/privacy-policy"
                            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) hover:underline"
                          >
                            View our Privacy Policy

                            <ArrowUpRight
                              size={16}
                              aria-hidden="true"
                            />
                          </Link>
                        )}

                      </div>
                    </div>
                  </div>
                </section>
              ))}

              {/* Contact Information */}
              <section
                id="contact-information"
                className="scroll-mt-28 pt-8"
              >
                <div className="flex items-start gap-3 sm:gap-4">

                  <span className="mt-1 shrink-0 text-sm font-semibold text-(--brand-blue-accessible)">
                    {contactSectionNumber}
                  </span>

                  <div className="min-w-0 flex-1">

                    <h2 className="text-xl font-semibold text-[#10264A] sm:text-2xl">
                      Contact Information
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-[#626B78] sm:text-base">
                      If you have questions about these Terms
                      of Service, our business practices,
                      or a potential engagement, you may
                      contact us through our website.
                    </p>

                    <div className="mt-4 sm:mt-6 rounded-xl border border-[#D4E9F3] bg-[#EAF5FA] p-4 sm:p-6">

                      <h3 className="font-semibold text-[#10264A]">
                        Ascend Business Systems
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#626B78]">
                        Please provide relevant details
                        about your inquiry so we can
                        understand and address your concerns.
                      </p>

                      <Link
                        to="/contact?service=other&source=Terms+of+Service#contact-form"
                        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) hover:underline"
                      >
                        Contact Us

                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                        />
                      </Link>

                    </div>
                  </div>
                </div>
              </section>

            </article>
          </div>
        </div>
      </section>

    </div>
  );
}
