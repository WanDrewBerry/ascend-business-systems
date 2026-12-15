import { containsInappropriateContent, CONTENT_MODERATION_MESSAGE } from "../../shared/contentModeration.js";
import { useState, useEffect, useRef } from "react";
import {
  CONTACT_LIMITS,
  FORM_LIMITS,
  validateTextFields,
  isValidEmail,
  isValidPhone
} from "../../shared/formValidation.js";

import { Link, useLocation } from "react-router-dom";
import PhoneInput from "react-phone-number-input/input";
import { getCountries, getCountryCallingCode, isPossiblePhoneNumber } from "react-phone-number-input";
import countryLabels from "react-phone-number-input/locale/en";

import {
  ChevronDown,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
  Info,
  ShieldCheck,

} from "lucide-react";

import {
  contactServices,
  engagementTypes,
  getServiceById,

} from "../data/services";

const SITE_KEY = import.meta.env.VITE_CONTACT_TURNSTILE_SITE_KEY;
let turnstilePromise;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstilePromise) {
    turnstilePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error("Verification unavailable"));
      script.onerror = () => { script.remove(); reject(new Error("Verification unavailable")); };
      document.head.appendChild(script);
    }).catch(error => { turnstilePromise = undefined; throw error; });
  }
  return turnstilePromise;
}

// Observe the full form width, independently of the compact widget's width.
export function ResponsiveTurnstile({
  sitekey, action, widgetRef, setToken, setVerificationError, failureMessage, unavailableMessage,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!sitekey) return;
    const container = containerRef.current;
    let active = true;
    let observer;

    loadTurnstile().then(api => {
      if (!active) return;

      function resize() {
        if (!active) return;
        const width = container.getBoundingClientRect().width;
        const size = width < 300 ? "compact" : "flexible";
        const previous = widgetRef.current;
        if (!width || previous?.size === size) return;

        // Invalidate old callbacks synchronously, before removing the iframe.
        widgetRef.current = null;
        setToken("");
        if (previous) api.remove(previous.id);

        const host = document.createElement("div");
        if (size === "compact") host.className = "mx-auto w-[150px]";
        container.replaceChildren(host);

        function update(value, error) {
          if (widgetRef.current !== widget) return;
          widget.token = value;
          setToken(value);
          if (error !== undefined) setVerificationError(error);
        }

        const widget = {
          size,
          token: "",
          reset() {
            // A request may finish after a resize replaced its widget.
            if (widgetRef.current !== widget) return;
            update("");
            api.reset(widget.id);
          },
        };
        widgetRef.current = widget;
        try {
          widget.id = api.render(host, {
            sitekey, action, size,
            callback: value => update(value, ""),
            "expired-callback": () => update(""),
            "error-callback": () => update("", failureMessage),
          });
        } catch {
          update("", unavailableMessage);
          widgetRef.current = null;
        }
      }

      observer = new ResizeObserver(resize);
      observer.observe(container);
      resize();
    }).catch(() => {
      if (active) setVerificationError(unavailableMessage);
    });

    return () => {
      active = false;
      observer?.disconnect();
      const widget = widgetRef.current;
      widgetRef.current = null;
      if (widget) window.turnstile?.remove(widget.id);
    };
  }, [sitekey, action, widgetRef, setToken, setVerificationError, failureMessage, unavailableMessage]);

  return <div ref={containerRef} className="min-w-0" />;
}

const inputClass =
  "w-full rounded-xl border border-[#E7E3DC] bg-white min-h-11 px-3 py-2.5 text-sm md:px-4 md:py-3 text-[#10264A] outline-none transition placeholder:text-[#626B78] focus:border-[#038DCA] focus:ring-2 focus:ring-[#038DCA]/10";

const selectClass =
  `${inputClass} appearance-none cursor-pointer pr-12`;

const labelClass =
  "mb-2 block text-sm font-medium text-[#10264A]";

// Service categories available for multiple-service inquiries

const multipleServiceOptions = contactServices
  .filter(
    (service) =>
      ![
        "multiple-services",
        "other",
        "not-sure-yet",
      ].includes(service.id)
  )
  .map((service) => service.category);

const countryOptions = getCountries()
  .map((code) => ({
    code,
    name: countryLabels[code] || code,
    dial: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

function CountrySelector({ country, onChange }) {
  const [search, updateSearch] = useState("");
  const setSearch = value => updateSearch(value.slice(0, FORM_LIMITS.search));
  const detailsRef = useRef(null);
  const selected = countryOptions.find((item) => item.code === country);
  const query = search.trim().toLowerCase();
  const matches = countryOptions.filter((item) =>
    `${item.name} ${item.dial} ${item.code}`.toLowerCase().includes(query)
  );

  function chooseCountry(code) {
    onChange(code || undefined);
    setSearch("");
    if (detailsRef.current) {
      detailsRef.current.open = false;
      detailsRef.current.querySelector("summary")?.focus();
    }
  }

  return (
    <details ref={detailsRef} className="relative min-w-0" onKeyDown={(event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        detailsRef.current.open = false;
        detailsRef.current.querySelector("summary")?.focus();
      }
    }}>
      <summary className={`${inputClass} flex cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden`}>
        <span className="truncate">{selected ? `${selected.name} (${selected.dial})` : "Select country"}</span>
        <ChevronDown size={16} className="shrink-0 text-[#626B78]" aria-hidden="true" />
      </summary>
      <div className="absolute left-0 top-full z-20 mt-2 w-full min-w-0 rounded-xl border border-[#E7E3DC] bg-white p-3 shadow-lg sm:w-72">
        <input type="search" aria-label="Search countries or dialing codes" placeholder="Search country or code" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }} className={inputClass} />
        <div className="mt-2 max-h-56 overflow-y-auto" aria-label="Countries">
          <button type="button" onClick={() => chooseCountry(undefined)} className="block w-full rounded-md px-3 py-2 text-left text-sm text-[#626B78] hover:bg-[#EAF5FA]">International / no country</button>
          {matches.map((item) => (
            <button key={item.code} type="button" onClick={() => chooseCountry(item.code)} aria-pressed={country === item.code} className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm text-[#10264A] hover:bg-[#EAF5FA] ${country === item.code ? "bg-[#EAF5FA] font-semibold" : ""}`}>
              <span>{item.name}</span><span className="shrink-0 text-[#626B78]">{item.dial}</span>
            </button>
          ))}
          {!matches.length && <p className="px-3 py-2 text-xs text-[#626B78]">No matching countries.</p>}
        </div>
      </div>
    </details>
  );
}

function SelectArrow() {
  return (
    <ChevronDown
      size={18}
      strokeWidth={1.8}
      aria-hidden="true"
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#626B78]"
    />
  );

}

export default function Contact() {
  const location = useLocation();

  return (
    <ContactForm
      key={`${location.pathname}${location.search}`}
      location={location}
    />
  );

}

function ContactForm({ location }) {
  const Heading = location.pathname === "/" ? "h2" : "h1";
  const [detailsCount, setDetailsCount] = useState(0);
  const params = new URLSearchParams(location.search);

  const requestedService = params.get("service");
  const requestedEngagement = params.get("engagement");
  const requestedSource = params.get("source");

  // Validate incoming service and engagement IDs
  const initialService =
    getServiceById(requestedService)?.id || "";

  const initialEngagement =
    engagementTypes.find(
      (item) => item.id === requestedEngagement
    )?.id || "";

  const inquirySource =
    requestedSource?.trim().slice(0, CONTACT_LIMITS.inquirySource) ||
    (location.pathname === "/"
      ? "Homepage - Contact Section"
      : "Direct Contact");

  // Dynamic form fields
  const [selectedService, setSelectedService] =
    useState(initialService);

  const [selectedRequirements, setSelectedRequirements] =
    useState([]);

  const [engagementType, setEngagementType] =
    useState(initialEngagement);

  const [country, setCountry] = useState(undefined);
  const [phone, setPhone] = useState(undefined);
  const [phoneError, setPhoneError] = useState("");
  const [phoneResetKey, setPhoneResetKey] = useState(0);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");

  const feedbackRef = useRef(null);
  const submittingRef = useRef(false);

  const widgetRef = useRef(null);
  const pendingRef = useRef(null);
  const [locked, setLocked] = useState(false);
  const [token, setToken] = useState("");
  const [verificationError, setVerificationError] = useState(() => SITE_KEY ? "" : "Verification is unavailable. Please contact us by email.");

  // Automatically scroll to submission feedback
  useEffect(() => {
    if (status && feedbackRef.current) {
      feedbackRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [status, statusType]);

  // Identify the selected service
  const activeService =
    getServiceById(selectedService);

  const isMultipleServices =
    selectedService === "multiple-services";

  const isCustomSolution =
    selectedService === "other";

  const isUnsure =
    selectedService === "not-sure-yet";

  // Determine which requirements to display
  const availableRequirements = isMultipleServices
    ? multipleServiceOptions
    : activeService?.offerings || [];

  function handleServiceChange(event) {
    setSelectedService(event.target.value);

    // Clear selections from the previous service
    setSelectedRequirements([]);
  }

  function handleRequirementChange(requirement) {
    setSelectedRequirements((previous) =>
      previous.includes(requirement)
        ? previous.filter(
          (item) => item !== requirement
        )
        : [...previous, requirement]
    );
  }

  function clearContentError(event) {
    event.target.setCustomValidity?.("");
  }

  function validateProfessionalContent(form) {
    const fields = ['projectDetails'];
    for (const name of fields) {
      const field = form.elements.namedItem(name);
      if (field && containsInappropriateContent(field.value)) {
        field.setCustomValidity(CONTENT_MODERATION_MESSAGE);
        field.reportValidity();
        return false;
      }
    }
    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (submittingRef.current) return;

    const form = event.currentTarget;
    if (!pendingRef.current && !validateProfessionalContent(form)) return;
    const formData = new FormData(form);
    if (formData.get("website")) return;
    if (!pendingRef.current && phone && (!isPossiblePhoneNumber(phone) || !isValidPhone(phone))) {
      setPhoneError("Please enter a complete international phone number.");
      document.getElementById("contactNumber")?.focus();
      return;
    }
    const widget = widgetRef.current;
    if (!token || widget?.token !== token) { setStatus("Please complete verification."); setStatusType("error"); return; }
    if (!pendingRef.current) {
      const inquiry = Object.fromEntries(formData.entries());
      Object.assign(inquiry, {
        contactNumber: phone || "", country: country ? countryLabels[country] || country : "",
        serviceNeeded: activeService?.category || "",
        specificRequirements: selectedRequirements.join(", ") || "Not specified",
        engagementType: engagementTypes.find(item => item.id === engagementType)?.label || "Not specified",
        inquirySource
      });
      const validation = validateTextFields(
        inquiry,
        CONTACT_LIMITS,
        ["fullName", "email", "serviceNeeded", "projectDetails"]
      );

      if (!validation.valid || !isValidEmail(inquiry.email)) {
        const fieldName = validation.valid ? "email" : validation.field;
        const field = form.elements.namedItem(fieldName);

        if (field && typeof field.setCustomValidity === "function") {
          field.setCustomValidity(
            "Please enter a valid value within the allowed character limit."
          );
          field.reportValidity();
        }

        setStatus("Please review your inquiry details.");
        setStatusType("error");
        return;
      }

      inquiry.fullName = inquiry.fullName.trim();
      inquiry.email = inquiry.email.trim();
      inquiry.projectDetails = inquiry.projectDetails.trim();

      pendingRef.current = { submissionId: crypto.randomUUID(), inquiry };
    }
    submittingRef.current = true;
    setIsSubmitting(true); setStatus(""); setStatusType("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...pendingRef.current, turnstileToken: token })
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok === true && typeof result.id === "string" && result.id.startsWith("ABS-INQ-")) {
        pendingRef.current = null; setLocked(false);
        setStatus(`Your inquiry has been received. Reference: ${result.id}. Please check your email for confirmation.`);
        setStatusType("submitted");
        form.reset(); setDetailsCount(0); setSelectedService(initialService); setSelectedRequirements([]);
        setEngagementType(initialEngagement); setCountry(undefined); setPhone(undefined);
        setPhoneError(""); setPhoneResetKey(previous => previous + 1);
      } else if (response.status === 400 && result.code === "INAPPROPRIATE_CONTENT" && !locked) {
        pendingRef.current = null; setLocked(false);
        setStatus(CONTENT_MODERATION_MESSAGE); setStatusType("error");
      } else if (response.status === 400 && result.code === "INVALID_REQUEST" && !locked) {
        pendingRef.current = null; setLocked(false);
        setStatus("Please check your inquiry details and try again."); setStatusType("error");
      } else {
        setLocked(true); setStatusType("error");
        setStatus(response.status === 429 ? "Too many requests. Wait a moment, then retry the same inquiry." : result.code === "VERIFICATION_FAILED" ? "Verification failed. Complete verification and retry the same inquiry." : "Receipt could not be confirmed. Retry the same inquiry without refreshing, or contact us by email.");
      }
    } catch {
      setLocked(true); setStatusType("error");
      setStatus("Receipt could not be confirmed. Retry the same inquiry without refreshing, or contact us by email.");
    } finally {
      submittingRef.current = false; setIsSubmitting(false);
      widget.reset();
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-[#FAF9F6] py-12 md:py-32"
    >
      <div className="site-container">

        {/* Section Header */}
        <div className="mx-auto mb-6 max-w-3xl text-center md:mb-12">

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">
            Get in Touch
          </p>

          <Heading className="mb-4 text-3xl font-semibold leading-tight tracking-tight text-[#10264A] md:mb-6 md:text-5xl">
            Let's explore{" "}
            <span className="text-[#038DCA]">
              how we can help.
            </span>
          </Heading>

          <p className="mx-auto max-w-2xl text-base leading-7 text-[#626B78]">
            Whether you're facing a business challenge,
            exploring a new idea, planning a project,
            or looking for ongoing support, we'd love
            to understand your needs.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#626B78]">
            You don't need to have everything figured out.
            Tell us what you're looking to achieve, and
            we'll explore the possibilities together.
          </p>

          {location.pathname !== "/" && (
            <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-6 text-[#626B78]">
              Serving businesses across the United States and worldwide.
              <span className="block font-medium text-(--brand-blue-accessible)">
                Remote-first. Globally connected.
              </span>
            </p>
          )}

        </div>

        {/* Contact Form */}
        <form
          id="contact-form"
          onSubmit={handleSubmit}
          onInput={clearContentError}
          className="relative mx-auto max-w-2xl scroll-mt-32 space-y-4 md:space-y-6 rounded-2xl border border-[#E7E3DC] bg-white p-4 shadow-sm sm:p-8"
        >

          {/* Honeypot */}
          <div
            aria-hidden="true"
            className="absolute h-px w-px overflow-hidden opacity-0 pointer-events-none"
          >
            <label htmlFor="website">
              Leave this field empty
            </label>

            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Hidden Inquiry Source */}
          <input
            type="hidden"
            name="inquirySource"
            value={inquirySource}
          />

          {/* Form Fields */}
          <fieldset
            disabled={isSubmitting || locked}
            className="min-w-0 space-y-4 md:space-y-6 disabled:opacity-70"
          >

            {/* Full Name and Email */}
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6">

              <div>
                <label
                  htmlFor="fullName"
                  className={labelClass}
                >
                  Full Name *
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={CONTACT_LIMITS.fullName}
                  placeholder="Your full name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className={labelClass}
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={CONTACT_LIMITS.email}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>

            </div>

            {/* Contact Number */}
            <div>

              <label
                htmlFor="contactNumber"
                className={labelClass}
              >
                Contact Number

                <span className="ml-1 font-normal text-[#626B78]">
                  (Optional)
                </span>
              </label>

              <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <CountrySelector key={phoneResetKey} country={country} onChange={(nextCountry) => {
                  if (nextCountry !== country) {
                    setCountry(nextCountry);
                    setPhone(undefined);
                    setPhoneError("");
                  }
                }} />
                <PhoneInput
                  key={`${country || "international"}-${phoneResetKey}`}
                  id="contactNumber"
                  country={country}
                  {...(country ? {
                    international: true,
                    withCountryCallingCode: true
                  } : {})}
                  value={phone}
                  onChange={(value) => { setPhone(value); setPhoneError(""); }}
                  autoComplete="tel"
                  placeholder="Phone number"
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "contact-number-error" : undefined}
                  className={`${inputClass} min-w-0`}
                />
              </div>
              {phoneError && <p id="contact-number-error" role="alert" className="mt-1 text-xs text-red-700">{phoneError}</p>}

            </div>

            {/* Service Needed */}
            <div>

              <label
                htmlFor="serviceNeeded"
                className={labelClass}
              >
                Service Needed *
              </label>

              <div className="relative">

                <select
                  id="serviceNeeded"
                  name="serviceNeeded"
                  value={selectedService}
                  onChange={handleServiceChange}
                  className={selectClass}
                  required
                >

                  <option value="" disabled>
                    Select a service or area of interest
                  </option>

                  {contactServices.map((service) => (
                    <option
                      key={service.id}
                      value={service.id}
                    >
                      {service.category}
                    </option>
                  ))}

                </select>

                <SelectArrow />

              </div>


            </div>

            {/* Dynamic Specific Requirements */}
            {availableRequirements.length > 0 && (

              <fieldset className="rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] p-3 md:p-5">

                <legend className="px-2 text-sm font-semibold text-[#10264A]">

                  {isMultipleServices
                    ? "Areas of Interest"
                    : "Specific Requirements"}

                  <span className="ml-1 font-normal text-[#626B78]">
                    (Optional)
                  </span>

                </legend>


                <div className="grid gap-4 sm:grid-cols-2">

                  {[
                    ...availableRequirements,
                    "Other / Not Sure Yet",
                  ].map((requirement) => (

                    <label
                      key={requirement}
                      className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#10264A]"
                    >

                      <input
                        type="checkbox"
                        checked={selectedRequirements.includes(
                          requirement
                        )}
                        onChange={() =>
                          handleRequirementChange(requirement)
                        }
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#038DCA]"
                      />

                      <span>{requirement}</span>

                    </label>

                  ))}

                </div>

              </fieldset>

            )}

            {/* Custom Solution Guidance */}
            {isCustomSolution && (

              <div className="flex items-start gap-3 rounded-xl border border-[#038DCA]/15 bg-[#EAF5FA] p-3 md:p-4">

                <Info
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#038DCA]"
                />

                <div>

                  <h3 className="mb-1 text-sm font-semibold text-[#10264A]">
                    Have something different in mind?
                  </h3>

                  <p className="text-sm leading-6 text-[#626B78]">
                    Your requirements don't need to match
                    our listed services. Describe your
                    unique needs below, and we'll explore
                    the expertise and solutions that may
                    be suitable for your business.
                  </p>

                </div>

              </div>

            )}

            {/* Not Sure Yet Guidance */}
            {isUnsure && (

              <div className="flex items-start gap-3 rounded-xl border border-[#038DCA]/15 bg-[#EAF5FA] p-3 md:p-4">

                <Info
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#038DCA]"
                />

                <div>

                  <h3 className="mb-1 text-sm font-semibold text-[#10264A]">
                    Not sure where to start?
                  </h3>

                  <p className="text-sm leading-6 text-[#626B78]">
                    That's okay. Tell us about your
                    business, challenges, goals, or
                    ideas. We can explore possible
                    approaches together before defining
                    a specific service or solution.
                  </p>

                </div>

              </div>

            )}

            {/* Engagement Type */}
            <div>

              <label
                htmlFor="engagementType"
                className={labelClass}
              >
                Engagement Type

                <span className="ml-1 font-normal text-[#626B78]">
                  (Optional)
                </span>

              </label>

              <div className="relative">

                <select
                  id="engagementType"
                  name="engagementType"
                  value={engagementType}
                  onChange={(event) =>
                    setEngagementType(event.target.value)
                  }
                  className={selectClass}
                >

                  <option value="">
                    Select an engagement type
                  </option>

                  {engagementTypes.map((type) => (
                    <option
                      key={type.id}
                      value={type.id}
                    >
                      {type.label}
                    </option>
                  ))}

                </select>

                <SelectArrow />

              </div>


            </div>

            {/* Business Needs and Requirements */}
            <div>

              <label
                htmlFor="projectDetails"
                className={labelClass}
              >
                Business Needs & Requirements *
              </label>

              <textarea
                id="projectDetails"
                name="projectDetails"
                rows={5}
                maxLength={CONTACT_LIMITS.projectDetails}
                onChange={event => setDetailsCount(event.target.value.length)}
                aria-describedby="contact-details-count"
                placeholder="Tell us about your business goals, challenges, ideas, current situation, or specific requirements."
                className={`${inputClass} resize-y`}
                required
              />
              <p id="contact-details-count" className="mt-2 text-right text-xs text-[#626B78]">
                {detailsCount.toLocaleString()} / {CONTACT_LIMITS.projectDetails.toLocaleString()} characters
              </p>


            </div>

          </fieldset>

          {/* Bot verification remains available for safe retries. */}
          <ResponsiveTurnstile
            sitekey={SITE_KEY}
            action="contact"
            widgetRef={widgetRef}
            setToken={setToken}
            setVerificationError={setVerificationError}
            failureMessage="Verification failed. Please retry or refresh the page."
            unavailableMessage="Verification unavailable. Please refresh the page."
          />
          {verificationError && <p role="alert" className="text-sm text-red-700">{verificationError}</p>}
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !token}
            aria-busy={isSubmitting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-(--brand-blue-accessible) px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-(--brand-blue-accessible-hover) disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >

            {isSubmitting ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                  aria-hidden="true"
                />

                Sending Inquiry...
              </>
            ) : (
              locked ? "Retry Inquiry" : "Send Inquiry"
            )}

          </button>

          {/* Submission Feedback */}
          {status && (

            <div
              ref={feedbackRef}
              role={
                statusType === "error"
                  ? "alert"
                  : "status"
              }
              className={`flex scroll-mt-32 items-start gap-3 rounded-xl border p-4 md:p-5 ${statusType === "error"
                ? "border-red-200 bg-red-50"
                : "border-green-200 bg-green-50"
                }`}
            >

              {/* Feedback Icon */}
              {statusType === "error" ? (

                <CircleAlert
                  size={24}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-red-600"
                  aria-hidden="true"
                />

              ) : (

                <CircleCheck
                  size={24}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-green-600"
                  aria-hidden="true"
                />

              )}

              {/* Feedback Content */}
              <div className="flex-1">

                <h3
                  className={`mb-1.5 text-sm font-semibold ${statusType === "error"
                    ? "text-red-800"
                    : "text-green-800"
                    }`}
                >

                  {statusType === "error"
                    ? "Unable to send your inquiry"
                    : "Thank you for reaching out!"}

                </h3>

                <p
                  className={`text-sm leading-6 ${statusType === "error"
                    ? "text-red-700"
                    : "text-green-700"
                    }`}
                >
                  {status}
                </p>

              </div>

            </div>

          )}

          {/* Privacy Note */}
          <div className="flex items-start gap-2 text-xs leading-6 text-[#626B78]">
            <ShieldCheck size={16} className="mt-1 shrink-0" aria-hidden="true" />
            <p>
              Your information will be used to review and respond to your inquiry.
              Please avoid sharing sensitive personal information in this form.
              Learn more in our{" "}
              <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-medium text-(--brand-blue-accessible)! underline">
                Privacy Policy
              </Link>.
            </p>
          </div>

        </form>


      </div>
    </section>
  );

}
