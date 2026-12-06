
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Ascend Business Systems respects your privacy and recognizes the importance of handling personal information responsibly.",
      "This Privacy Policy describes how we collect, use, store, disclose, and protect personal information when you visit our website, submit a business inquiry, or communicate with us.",
      "Our approach to data privacy is guided by Republic Act No. 10173, otherwise known as the Data Privacy Act of 2012, and other applicable data protection requirements.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: [
      "We collect information that you voluntarily provide when communicating with us or submitting an inquiry through our website.",
    ],
    items: [
      "Full name",
      "Email address",
      "Contact number",
      "Services and areas of interest",
      "Preferred engagement type",
      "Business needs and project requirements",
      "Other information voluntarily provided during communications",
      "Inquiry source and submission date and time",
    ],
    closing:
      "Our hosting and technology providers may also process technical information, such as IP addresses, browser information, device information, and security-related activity. Please avoid submitting passwords, financial account information, or sensitive personal information through our general inquiry form.",
  },
  {
    id: "use-of-information",
    title: "How We Use Your Information",
    paragraphs: [
      "We process personal information for legitimate business and operational purposes, including:",
    ],
    items: [
      "Responding to business inquiries and requests",
      "Understanding your business needs and requirements",
      "Evaluating potential solutions and project opportunities",
      "Preparing proposals, quotations, and service recommendations",
      "Sending inquiry confirmations and relevant communications",
      "Maintaining business and communication records",
      "Supporting website security and operational reliability",
      "Meeting applicable legal and regulatory obligations",
    ],
    closing:
      "We do not sell personal information. Where separate permission is required for marketing communications, we will obtain that permission before sending such communications.",
  },
  {
    id: "lawful-basis",
    title: "Lawful Basis for Processing",
    paragraphs: [
      "Depending on the circumstances, we process personal information on one or more applicable legal grounds:",
    ],
    items: [
      "Taking steps requested by you before entering into a service agreement",
      "Performing our obligations under an existing agreement",
      "Pursuing legitimate business interests, subject to your privacy rights",
      "Meeting applicable legal and regulatory obligations",
      "Obtaining your consent where consent is required",
    ],
    closing:
      "Providing information through our website is voluntary. However, withholding information necessary to assess your inquiry may limit our ability to respond or provide assistance.",
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    paragraphs: [
      "We may disclose information to authorized individuals and service providers where necessary to support our business operations and respond to your requirements.",
    ],
    items: [
      "Google services for inquiry storage, processing, and email communications",
      "Slack for internal inquiry notifications and coordination",
      "Cloudflare for website hosting, delivery, and security",
      "Authorized specialists or contractors where necessary and supported by an applicable legal basis",
      "Government authorities or regulatory bodies where disclosure is legally required",
    ],
    closing:
      "Our technology providers may process information outside the Philippines. Where applicable, we are responsible for ensuring appropriate safeguards for such processing.",
  },
  {
    id: "data-security",
    title: "Data Storage and Security",
    paragraphs: [
      "Information submitted through our website is processed electronically using cloud-based technology platforms and business communication systems.",
      "We seek to apply appropriate organizational, physical, and technical safeguards to protect personal information against unauthorized access, disclosure, alteration, loss, or misuse.",
      "Although reasonable precautions are taken, no electronic storage or internet transmission method can be guaranteed to be completely secure.",
      "Where a personal data breach requires notification under applicable law, we will notify the relevant authorities and affected individuals as required.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      "Personal information is retained only for as long as reasonably necessary to fulfill the purposes for which it was collected.",
      "Business inquiry records that do not result in a client engagement are subject to a standard retention period of 12 months after the last relevant communication, unless continued retention is justified by an applicable legal or legitimate business requirement.",
      "Records relating to active or completed client engagements may be retained according to contractual, operational, accounting, and legal requirements.",
      "When information is no longer required, it will be securely deleted or anonymized, subject to applicable retention obligations and backup limitations.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Website Technologies",
    paragraphs: [
      "Our website and its technology providers may use cookies or similar technologies to support essential functionality, website delivery, and security.",
      "You may manage cookie preferences through your browser settings. Disabling certain technologies may affect website functionality.",
      "Any additional analytics, advertising, or tracking technologies will be disclosed as applicable, with consent mechanisms provided where required.",
    ],
  },
  {
    id: "privacy-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      "Subject to applicable laws and limitations, you may exercise rights relating to your personal information, including:",
    ],
    items: [
      "Being informed about how your information is processed",
      "Requesting access to your personal information",
      "Requesting correction of inaccurate or incomplete information",
      "Requesting deletion or restriction of processing",
      "Objecting to certain processing activities",
      "Withdrawing consent where processing relies on consent",
      "Requesting data portability where applicable",
      "Seeking compensation where legally entitled",
      "Filing a complaint with the appropriate data protection authority",
    ],
    closing:
      "We may request reasonable verification of your identity before fulfilling a privacy-related request.",
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to external websites, applications, or third-party services.",
      "These external platforms operate under their own privacy policies and terms. We encourage you to review their privacy practices before providing personal information.",
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy to reflect changes in our business operations, technology, legal requirements, or data processing practices.",
      "Updated versions will be published on this page. Where required, we will provide appropriate notice of material changes.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  function scrollToSection(event, sectionId) {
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
            <ShieldCheck
              size={16}
              className="text-[#038DCA]"
              aria-hidden="true"
            />

            <span className="text-xs font-semibold uppercase tracking-widest text-[#10264A]">
              Legal &amp; Privacy
            </span>
          </div>

          <h1 className="mt-4 sm:mt-6 text-4xl font-semibold tracking-tight text-[#10264A] sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>

          <p className="mt-4 sm:mt-5 max-w-2xl text-base leading-relaxed text-[#626B78] sm:text-lg">
            We value your privacy and believe in being transparent
            about how your personal information is collected, used,
            and protected.
          </p>

          {/* Set the actual publication date before launch. */}
          <p className="mt-4 sm:mt-6 text-sm text-[#626B78]">
            Ascend Business Systems
          </p>

        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="site-container">

          <div className="grid min-w-0 grid-cols-1 items-start gap-6 md:gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">

            {/* Table of Contents */}
            <aside className="rounded-2xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 sm:p-6 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">

              <h2 className="text-sm font-semibold uppercase tracking-widest text-[#10264A]">
                Contents
              </h2>

              <nav
                aria-label="Privacy Policy contents"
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
                      className="flex min-h-10 items-start gap-3 rounded-lg px-2 py-2 text-sm text-[#626B78] transition-colors hover:bg-[#EAF5FA] hover:text-(--brand-blue-accessible-hover)"
                    >
                      <span className="text-xs font-semibold text-(--brand-blue-accessible)">
                        12
                      </span>

                      <span>Contact Information</span>
                    </a>
                  </li>
                </ol>
              </nav>

            </aside>

            {/* Policy Sections */}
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
                    12
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-semibold text-[#10264A] sm:text-2xl">
                      Contact Information
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-[#626B78] sm:text-base">
                      If you have questions about this Privacy Policy
                      or wish to exercise your privacy rights, you may
                      contact Ascend Business Systems through our
                      website's contact form.
                    </p>

                    <div className="mt-4 sm:mt-6 rounded-xl border border-[#D4E9F3] bg-[#EAF5FA] p-4 sm:p-6">

                      <h3 className="font-semibold text-[#10264A]">
                        Ascend Business Systems
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#626B78]">
                        Please indicate that your message concerns
                        a privacy-related request so it can be
                        addressed appropriately.
                      </p>

                      <Link
                        to="/contact?service=other&source=Privacy+Policy#contact-form"
                        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) hover:underline"
                      >
                        Contact Us
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                        />
                      </Link>

                    </div>

                    <p className="mt-4 sm:mt-5 text-sm leading-7 text-[#626B78]">
                      You may also visit the National Privacy
                      Commission for information about your data
                      privacy rights and available complaint
                      procedures.
                    </p>

                    <a
                      href="https://privacy.gov.ph/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--brand-blue-accessible) hover:underline"
                    >
                      National Privacy Commission
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                      />
                    </a>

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
