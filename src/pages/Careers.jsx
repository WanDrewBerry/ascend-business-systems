import { containsInappropriateContent, CONTENT_MODERATION_MESSAGE } from "../../shared/contentModeration.js";
import { useState, useRef, useEffect } from 'react';
import {
  CAREERS_LIMITS,
  FORM_LIMITS,
  validateTextFields,
  isValidEmail,
  isValidPhone,
  isValidProfileUrl
} from "../../shared/formValidation.js";
import PhoneInput from "react-phone-number-input/input";
import { getCountries, getCountryCallingCode, isPossiblePhoneNumber } from "react-phone-number-input";
import countryLabels from "react-phone-number-input/locale/en";
import { Link } from 'react-router-dom';
import ExpandableCard from '../components/ui/ExpandableCard';
import CTAButton from '../components/ui/CTAButton';
import { ChevronDown, ArrowRight, Workflow, CodeXml, Palette, ClipboardList, BrainCircuit, ChartNoAxesCombined, Megaphone, PenTool, Cloud, ShieldCheck, BriefcaseBusiness, Headset, CheckCircle2 } from 'lucide-react';
import { careerExpertise, engagementTypes, getPositionsByExpertise, getSkillsByExpertise, OTHER_POSITION } from '../data/careerSkills';

const icons = {workflow: Workflow, 'code-xml': CodeXml, palette: Palette, 'clipboard-list': ClipboardList, 'brain-circuit': BrainCircuit, 'chart-no-axes-combined': ChartNoAxesCombined, megaphone: Megaphone, 'pen-tool': PenTool, cloud: Cloud, 'shield-check': ShieldCheck, 'briefcase-business': BriefcaseBusiness, headset: Headset};
const input = 'block min-w-0 w-full rounded-xl border border-[#E7E3DC] bg-white min-h-11 px-3 py-2.5 text-sm md:px-4 md:py-3 text-[#10264A] placeholder:text-[#626B78] outline-none focus:border-[#038DCA] focus:ring-2 focus:ring-[#038DCA]/10';
const label = 'flex min-w-0 flex-col gap-2 text-sm font-medium text-[#10264A]';
const inputClass = input;
const selectClass = `${input} h-11 md:h-12 cursor-pointer appearance-none pr-10 bg-no-repeat bg-[position:right_16px_center] bg-[length:16px_16px] bg-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%23626B78%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27m6%209%206%206%206-6%27/%3E%3C/svg%3E")]`;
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
      <summary className={`${inputClass} h-11 md:h-12 flex cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden`}>
        <span className="truncate">{selected ? `${selected.name} (${selected.dial})` : "Select country"}</span>
        <ChevronDown size={16} className="shrink-0 text-[#626B78]" aria-hidden="true" />
      </summary>
      <div className="absolute left-0 top-full z-20 mt-2 w-full min-w-0 rounded-xl border border-[#E7E3DC] bg-white p-3 shadow-lg sm:w-72">
        <input type="search" aria-label="Search countries or dialing codes" placeholder="Search country or code" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }} className={inputClass} />
        <div className="mt-2 max-h-56 overflow-y-auto" aria-label="Countries">
          <button type="button" onClick={() => chooseCountry(undefined)} className="block w-full rounded-md px-3 py-2 text-left text-sm text-[#626B78] hover:bg-[#EAF5FA]">Clear selection</button>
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

function Field({name, title, type='text', required=false, placeholder}) {
  return <label className={label}><span>{title}{required ? ' *' : ' (Optional)'}</span><input className={`${input} h-11 md:h-12`} name={name} type={type} required={required} placeholder={placeholder} maxLength={CAREERS_LIMITS[name] ?? 500}/></label>;
}
function ResumeUpload() {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  function chooseFile(next) {
    const message = !next ? '' :
      next.name.length > FORM_LIMITS.resumeFilename
      ? 'Please shorten your resume filename to 255 characters or fewer.' : !/\.(pdf|doc|docx)$/i.test(next.name)
      ? 'Please choose a PDF, DOC, or DOCX file.'
      : next.size === 0 || next.size > FORM_LIMITS.resumeBytes
        ? 'Please choose a non-empty file no larger than 5 MB.' : '';
    setError(message);
    setFile(message ? null : next || null);
    if (message || !next) fileRef.current.value = '';
    else {
      const transfer = new DataTransfer();
      transfer.items.add(next);
      fileRef.current.files = transfer.files;
    }
    fileRef.current.setCustomValidity(message);
  }

  return (
    <div className={label}>
      <label htmlFor="career-resume">Upload Resume *</label>
      <div className={`relative rounded-xl border border-dashed p-4 md:p-6 text-center ${dragging ? 'border-[#038DCA] bg-[#EAF5FA]' : 'border-[#E7E3DC] bg-[#FAF9F6]'}`}
        onDragOver={e=>{e.preventDefault();setDragging(true);}}
        onDragLeave={()=>setDragging(false)}
        onDrop={e=>{e.preventDefault();setDragging(false);chooseFile(e.dataTransfer.files[0]);}}>
        <Cloud size={30} className="mx-auto mb-3 text-[#038DCA]" aria-hidden="true"/>
        <p className="font-semibold">Click to upload or drag and drop</p>
        <p id="resume-help" className="mt-2 text-xs text-[#626B78]">PDF, DOC, or DOCX · Maximum 5 MB</p>
        <input ref={fileRef} id="career-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required aria-describedby="resume-help resume-error" aria-invalid={Boolean(error)} onChange={e=>chooseFile(e.target.files[0])} className="sr-only"/>
        <button type="button" onClick={()=>fileRef.current.click()} className="mt-3 min-h-11 md:mt-4 rounded-lg bg-[#10264A] px-5 py-2 text-sm font-semibold text-white">{file ? 'Replace File' : 'Choose File'}</button>
      </div>
      {file && <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E7E3DC] p-3"><span className="min-w-0 break-all">{file.name} ({(file.size / 1024).toFixed(1)} KB)</span><button type="button" onClick={()=>chooseFile(null)} className="shrink-0 font-semibold text-(--brand-blue-accessible) underline">Remove</button></div>}
      {error && <p id="resume-error" role="alert" className="text-xs text-red-700">{error}</p>}
    </div>
  );
}

// Load Turnstile once, including when navigating between React routes.
let turnstileLoader;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileLoader) turnstileLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error('Verification unavailable'));
    script.onerror = () => { script.remove(); reject(new Error('Verification unavailable')); };
    document.head.appendChild(script);
  }).catch(error => { turnstileLoader = undefined; throw error; });
  return turnstileLoader;
}
function resumeBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Careers() {
  const [summaryCount, setSummaryCount] = useState(0);
  const [notesCount, setNotesCount] = useState(0);
  const [primary,setPrimary] = useState('');
  const [position,setPosition] = useState('');
  const [additional,setAdditional] = useState([]);
  const [skills,setSkills] = useState([]);
  const [search,updateSearch] = useState('');
  const setSearch = value => updateSearch(value.slice(0, FORM_LIMITS.search));
  const [country, setCountry] = useState(undefined);
  const [phone, setPhone] = useState(undefined);
  const [engagement, setEngagement] = useState([]);
  const [token, setToken] = useState('');
  const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const [verificationError, setVerificationError] = useState(() => sitekey ? '' : 'Verification is not configured.');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [applicationId, setApplicationId] = useState('');
  const [resetKey, setResetKey] = useState(0);
  const [uncertain, setUncertain] = useState(false);
  const widgetContainer = useRef(null);
  const widgetId = useRef(null);
  const submitting = useRef(false);
  const pending = useRef(null);
  useEffect(() => {
    let active = true;
    if (!sitekey) return;
    loadTurnstile().then(api => {
      if (!active || !widgetContainer.current) return;
      widgetId.current = api.render(widgetContainer.current, {
        sitekey, action: 'careers', size: 'flexible',
        callback: value => { setToken(value); setVerificationError(''); },
        'expired-callback': () => setToken(''),
        'error-callback': () => { setToken(''); setVerificationError('Verification failed. Please retry or reload the page.'); }
      });
    }).catch(() => { if (active) setVerificationError('Unable to load verification. Please reload the page.'); });
    return () => {
      active = false;
      if (widgetId.current !== null) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [sitekey]);
  const phoneError = phone && (!isPossiblePhoneNumber(phone) || !isValidPhone(phone));
  const formRef = useRef(null);
  const available = getSkillsByExpertise([primary,...additional]);
  const filtered = available.filter(s=>s.toLowerCase().includes(search.trim().toLowerCase()));
  function changePrimary(id) {
    if(id===primary) return;
    const next=additional.filter(a=>a!==id);
    setPrimary(id); setPosition(''); setAdditional(next);
    setSkills(old=>old.filter(s=>getSkillsByExpertise([id,...next]).includes(s)));
  }
  function toggleArea(id) {
    const next=additional.includes(id)?additional.filter(a=>a!==id):[...additional,id];
    setAdditional(next); setSkills(old=>old.filter(s=>getSkillsByExpertise([primary,...next]).includes(s)));
  }
  function scrollToForm(id) {
    if(id && !submitting.current && !pending.current) changePrimary(id);
    formRef.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  }
  function clearContentError(event) {
    event.target.setCustomValidity?.("");
  }

  function validateProfessionalContent(form) {
    const fields = ['currentRole', 'customExpertise', 'customPosition', 'otherSkills', 'availability', 'summary', 'notes'];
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

  async function submitApplication(event) {
    event.preventDefault();
    if (submitting.current) return;
    setMessage(''); setApplicationId('');
    if (!country || phoneError || !engagement.length || !token) {
      setMessage('Please complete the required fields and security verification.'); return;
    }
    const form = event.currentTarget;
    if (!pending.current && !validateProfessionalContent(form)) return;
    const data = new FormData(form);
    const file = data.get('resume');
    if (!pending.current && file instanceof File && containsInappropriateContent(file.name)) {
      setMessage('Please use a professional resume filename and upload it again.'); return;
    }
    if (!pending.current && (!(file instanceof File) || !file.size || file.name.length > FORM_LIMITS.resumeFilename || file.size > FORM_LIMITS.resumeBytes || !/\.(pdf|doc|docx)$/i.test(file.name))) {
      setMessage('Please upload a valid resume of up to 5 MB.'); return;
    }
    submitting.current = true; setBusy(true);
    let sent = false;
    try {
      if (!pending.current) {
        const application = Object.fromEntries(['fullName','email','currentRole','experience','customExpertise','customPosition','otherSkills','linkedin','portfolio','availability','hours','currency','rate','summary','notes'].map(key => [key, String(data.get(key) || '').trim()]));
        Object.assign(application, {
          country: countryLabels[country] || country, phone: phone || '',
          primaryExpertise: careerExpertise.find(a => a.id === primary)?.category || 'Other / Not Listed',
          position, additional: additional.map(id => careerExpertise.find(a => a.id === id)?.category).filter(Boolean),
          skills: [...skills], engagement: engagementTypes.filter(t => engagement.includes(t.id)).map(t => t.label),
          consent: data.get('consent') === 'on', website: String(data.get('website') || ''),
          resume: { name: file.name, base64: await resumeBase64(file) }
        });
        const requiredFields = [
          'fullName', 'email', 'country', 'experience',
          'primaryExpertise', 'position', 'availability',
          'currency', 'summary'
        ];

        if (primary === 'other') {
          requiredFields.push('customExpertise');
        }

        if (position === OTHER_POSITION) {
          requiredFields.push('customPosition');
        }

        const validation = validateTextFields(
          application,
          CAREERS_LIMITS,
          requiredFields
        );

        if (!validation.valid) {
          setMessage(`Please review the required field or character limit: ${validation.field || 'application'}.`);
          return;
        }

        if (!isValidEmail(application.email)) {
          setMessage('Please enter a valid email address.');
          return;
        }

        if (!isValidProfileUrl(application.linkedin) ||
            !isValidProfileUrl(application.portfolio)) {
          setMessage('Please enter valid HTTP or HTTPS profile links.');
          return;
        }

        const hours = Number(application.hours);
        const rate = Number(application.rate);

        if (!Number.isInteger(hours) ||
            hours < FORM_LIMITS.minWeeklyHours ||
            hours > FORM_LIMITS.maxWeeklyHours) {
          setMessage('Please enter between 1 and 168 working hours per week.');
          return;
        }

        if (!application.rate ||
            !Number.isFinite(rate) ||
            rate < 0) {
          setMessage('Please enter a valid hourly rate.');
          return;
        }

        pending.current = { submissionId: crypto.randomUUID(), application };
      }
      sent = true;
      const response = await fetch('/api/careers', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...pending.current, turnstileToken: token })
      });
      // Cloudflare rate limiting may return an HTML response instead of JSON.
      if (response.status === 429) {
        setUncertain(true);
        setMessage('Too many requests. Please wait at least 10 seconds, complete verification again, and retry the same application.');
        return;
      }
      const result = await response.json();
      if (response.ok && result.ok === true && typeof result.id === 'string' && result.id.startsWith('ABS-APP-')) {
        pending.current = null; setUncertain(false); setApplicationId(result.id);
        form.reset(); setSummaryCount(0); setNotesCount(0); setPrimary(''); setPosition(''); setAdditional([]); setSkills([]); setSearch('');
        setCountry(undefined); setPhone(undefined); setEngagement([]); setResetKey(k => k + 1);
      } else if (response.status === 400 && result.code === 'INAPPROPRIATE_CONTENT' && !uncertain) {
        pending.current = null;
        setMessage(CONTENT_MODERATION_MESSAGE);
      } else if (['VERIFICATION_FAILED','VERIFICATION_UNAVAILABLE','INVALID_REQUEST','TOO_LARGE','FORBIDDEN','UNAVAILABLE'].includes(result.code) && !uncertain) {
        pending.current = null;
        setMessage(result.code === 'TOO_LARGE' ? 'The application is too large. Please choose a smaller resume.' : 'Submission could not be accepted. Check your details and complete verification again.');
      } else {
        setUncertain(true);
        setMessage(result.code === 'REVIEW_REQUIRED' ? 'Your application needs review. Contact careers@ascendbusinesssystems.com before submitting again.' : 'We could not confirm your submission. Verify again and retry the same application.');
      }
    } catch {
      if (sent) setUncertain(true);
      setMessage(sent ? 'We could not confirm your submission. Verify again and retry the same application.' : 'Unable to prepare your resume. Please try again.');
    } finally {
      submitting.current = false; setBusy(false); setToken('');
      if (widgetId.current !== null) window.turnstile?.reset(widgetId.current);
    }
  }
  return <main className="bg-[#FAF9F6] text-[#10264A]">
    <section className="pb-12 pt-12 md:pb-24 md:pt-28">
      <div className="site-container">
        <p className="mb-4 md:mb-5 text-sm font-medium uppercase tracking-[0.2em] text-(--brand-blue-accessible)">Careers & Opportunities</p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#10264A] md:text-6xl">Build meaningful solutions. <span className="text-[#038DCA]">Grow with us.</span></h1>
        <p className="mt-5 md:mt-7 max-w-3xl text-base leading-8 text-[#626B78] md:text-lg">Connect with a growing network of professionals who share a passion for technology, creativity, and solving real business challenges.</p>
        <CTAButton onClick={() => scrollToForm()} variant="primary" size="md" showArrow className="mt-6 md:mt-8">Join Our Talent Network</CTAButton>
      </div>
    </section>
    <section className="border-y border-[#E7E3DC] bg-white py-12 md:py-16">
      <div className="site-container">
        <h2 className="text-center text-3xl font-semibold">Why work with us?</h2>
        <div className="mt-6 md:mt-8 grid gap-3 md:grid-cols-3 md:gap-6">
          {[['Meaningful work','Contribute to solutions that address real business needs.'],['Collaboration','Connect with professionals across different disciplines.'],['Flexible opportunities','Explore engagements aligned with your expertise and availability.']].map(([t,d])=>(
            <article key={t} className="rounded-2xl border border-[#E7E3DC] p-4 md:p-6">
              <div className="flex items-center gap-3 md:block">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#038DCA] md:mb-4" aria-hidden="true"/>
                <h3 className="font-semibold">{t}</h3>
              </div>
              <ExpandableCard title={t}>
                <p className="mt-2 text-sm leading-6 text-[#626B78]">{d}</p>
              </ExpandableCard>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="site-container py-12 md:py-20">
      <h2 className="text-center text-3xl font-semibold md:text-4xl">Find your area of expertise</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-[#626B78]">Choose the field you would like to apply for. These are talent network categories, not confirmed job vacancies.</p>
      <div className="mt-6 md:mt-10 grid items-start gap-3 sm:grid-cols-2 md:items-stretch md:gap-5 lg:grid-cols-3">
        {careerExpertise.map(area=>{
          const Icon=icons[area.icon]||BriefcaseBusiness;
          return (
            <article key={area.id} className="group flex h-full flex-col items-start rounded-2xl border border-[#E7E3DC] bg-white p-4 text-left transition hover:border-[#038DCA] hover:shadow-sm md:p-6">
              <div className="flex items-center gap-3 md:block">
                <Icon size={28} className="h-6 w-6 shrink-0 text-[#038DCA] md:mb-4 md:h-7 md:w-7" aria-hidden="true"/>
                <h3 className="font-semibold">{area.category}</h3>
              </div>
              <ExpandableCard title={area.category} className="w-full md:flex-1">
                <p className="mt-2 text-sm leading-6 text-[#626B78] md:mb-5">{area.description}</p>
              </ExpandableCard>
              <button type="button" onClick={()=>scrollToForm(area.id)} aria-label={`Apply for ${area.category}`} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-(--brand-blue-accessible) focus-visible:outline-2 focus-visible:outline-[#038DCA] md:mt-auto md:min-h-0">
                Apply for this area <ArrowRight size={16} aria-hidden="true"/>
              </button>
            </article>
          );
        })}
      </div>
    </section>
    <section className="border-y border-[#E7E3DC] bg-white py-10 md:py-14"><div className="site-container text-center"><h2 className="text-3xl font-semibold">Working arrangements</h2><p className="mt-4 text-[#626B78]">Tell us which engagement types suit you. Opportunities depend on future project needs.</p><div className="mt-6 flex flex-wrap justify-center gap-3">{engagementTypes.map(t=><span key={t.id} className="rounded-full border border-[#E7E3DC] px-4 py-2 text-sm">{t.label}</span>)}</div></div></section>
    <section ref={formRef} id="career-application" className="site-container scroll-mt-28 py-12 md:py-20"><h2 className="text-center text-3xl font-semibold md:text-4xl">Join our talent network</h2><p className="mx-auto mb-6 md:mb-10 mt-4 max-w-2xl text-center text-[#626B78]">Share your professional background and interests for potential future opportunities.</p>
      <form onSubmit={submitApplication} onInput={clearContentError} className="mx-auto max-w-3xl space-y-4 md:space-y-7 rounded-2xl border border-[#E7E3DC] bg-white p-4 shadow-sm sm:p-8">
        <fieldset disabled={busy || uncertain} className="min-w-0 space-y-4 md:space-y-7">
        <h3 className="text-lg font-semibold">Personal information</h3><div className="grid gap-4 sm:grid-cols-2 md:gap-5"><Field name="fullName" title="Full Name" required/><Field name="email" title="Email Address" type="email" required/><div className={label}><span id="career-country-label">Country *</span><div aria-labelledby="career-country-label" role="group"><CountrySelector country={country} onChange={next=>{if(next!==country){setCountry(next);setPhone(undefined);}}}/></div><input type="hidden" name="country" value={country || ''}/></div><div className={label}><label htmlFor="career-phone">Contact Number (Optional)</label><PhoneInput key={country || 'international'} id="career-phone" name="phone" country={country} international={country ? true : undefined} smartCaret={false} withCountryCallingCode={country ? true : undefined} value={phone} onChange={setPhone} autoComplete="tel" placeholder="Phone number" className={`${input} h-11 md:h-12`} aria-invalid={Boolean(phoneError)} aria-describedby={phoneError?'career-phone-error':undefined}/>{phoneError&&<p id="career-phone-error" role="alert" className="text-xs text-red-700">Enter a valid phone number.</p>}</div></div>
        <h3 className="border-t border-[#E7E3DC] pt-4 md:pt-6 text-lg font-semibold">Professional background</h3><div className="grid gap-4 sm:grid-cols-2 md:gap-5"><Field name="currentRole" title="Current Role"/><label className={label}>Years of Experience *<select name="experience" className={selectClass} required defaultValue=""><option value="" disabled>Select experience</option>{['Less than 1 year','1–2 years','3–5 years','6–10 years','More than 10 years'].map(x=><option key={x}>{x}</option>)}</select></label></div>
        <label className={label}>Primary Area of Expertise *<select name="primaryExpertise" className={selectClass} value={primary} onChange={e=>changePrimary(e.target.value)} required><option value="">Select expertise</option>{careerExpertise.map(a=><option key={a.id} value={a.id}>{a.category}</option>)}<option value="other">Other / Not Listed</option></select></label>
        {primary==='other'&&<Field name="customExpertise" title="Specify Expertise" required/>}
        <label className={label}>Desired Position *{!primary && <span id="position-guidance" className="text-xs font-normal text-[#626B78]">Select your primary area of expertise first.</span>}<select aria-describedby={!primary ? "position-guidance" : undefined} name="position" className={`${selectClass} disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#626B78]`} value={position} onChange={e=>setPosition(e.target.value)} required disabled={!primary}><option value="">Select position</option>{getPositionsByExpertise(primary).map(p=><option key={p}>{p}</option>)}</select></label>{position===OTHER_POSITION&&<Field name="customPosition" title="Specify Position" required/>}
        <fieldset className="rounded-xl border border-[#E7E3DC] p-4"><legend className="px-2 text-sm font-semibold">Additional Areas of Expertise (Optional)</legend><div className="grid gap-3 sm:grid-cols-2">{careerExpertise.filter(a=>a.id!==primary).map(a=><label key={a.id} className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#038DCA]" checked={additional.includes(a.id)} onChange={()=>toggleArea(a.id)}/>{a.category}</label>)}</div></fieldset>
        <fieldset className="rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] p-4"><legend className="px-2 text-sm font-semibold">Skills & Competencies</legend>{!available.length && <p id="skills-guidance" className="mb-2 text-xs font-normal text-[#626B78]">{!primary && !additional.length ? "Select at least one area of expertise to view available skills." : "No predefined skills for this selection. Use Other Skills below."}</p>}<input type="search" aria-label="Search skills" aria-describedby={!available.length ? "skills-guidance" : undefined} disabled={!available.length} placeholder="Search skills..." className={`${input} disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#626B78]`} value={search} onChange={e=>setSearch(e.target.value)}/><p className="my-3 text-xs text-[#626B78]">{skills.length} selected</p><div className="max-h-64 overflow-y-auto grid gap-3 p-2 sm:grid-cols-2">{filtered.map(s=><label key={s} className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#038DCA]" checked={skills.includes(s)} onChange={e=>setSkills(old=>e.target.checked?[...old,s]:old.filter(x=>x!==s))}/>{s}</label>)}</div>{available.length>0 && !filtered.length && <p className="text-sm text-[#626B78]">No matching skills.</p>}<div className="mt-4 flex flex-wrap gap-2">{skills.map(s=><button type="button" key={s} onClick={()=>setSkills(old=>old.filter(x=>x!==s))} aria-label={`Remove ${s}`} className="rounded-full border border-[#E7E3DC] bg-white px-3 py-1 text-xs">{s} ×</button>)}</div></fieldset>
        <Field name="otherSkills" title="Other Skills" placeholder="Additional skills or tools"/>
        <h3 className="border-t border-[#E7E3DC] pt-4 md:pt-6 text-lg font-semibold">Professional profile</h3><ResumeUpload key={resetKey}/><div className="grid gap-4 sm:grid-cols-2 md:gap-5"><Field name="linkedin" title="LinkedIn URL" type="url"/><Field name="portfolio" title="Portfolio URL" type="url"/></div>
        <h3 className="border-t border-[#E7E3DC] pt-4 md:pt-6 text-lg font-semibold">Work preferences</h3><fieldset><legend className="mb-3 text-sm font-medium">Preferred Engagement Types *</legend><div className="grid gap-3 sm:grid-cols-2">{engagementTypes.map(t=><label key={t.id} className="flex gap-2 text-sm"><input name="engagement" value={t.id} type="checkbox" checked={engagement.includes(t.id)} required={engagement.length===0} onChange={e=>setEngagement(old=>e.target.checked?[...old,t.id]:old.filter(id=>id!==t.id))} className="h-4 w-4 shrink-0 accent-[#038DCA]"/>{t.label}</label>)}</div></fieldset><div className="grid gap-4 sm:grid-cols-2 md:gap-5"><Field name="availability" title="Availability" required placeholder="e.g. Immediately"/><label className={label}>Hours per Week *<input name="hours" type="number" min={FORM_LIMITS.minWeeklyHours} max={FORM_LIMITS.maxWeeklyHours} required className={`${input} h-11 md:h-12`}/></label><label className={label}>Preferred Currency *<select name="currency" required className={selectClass}><option value="">Select currency</option>{['PHP','USD','EUR','GBP','AUD','CAD','SGD','Other'].map(c=><option key={c}>{c}</option>)}</select></label><label className={label}>Expected Hourly Rate *<input name="rate" type="number" min="0" step="0.01" required className={`${input} h-11 md:h-12`}/></label></div>
        <label className={label}>Professional Summary *<textarea name="summary" rows={4} maxLength={CAREERS_LIMITS.summary} required className={input} onChange={event => setSummaryCount(event.target.value.length)} aria-describedby="career-summary-count"/>
<span id="career-summary-count" className="text-right text-xs font-normal text-[#626B78]">{summaryCount.toLocaleString()} / {CAREERS_LIMITS.summary.toLocaleString()} characters</span></label><label className={label}>Additional Notes (Optional)<textarea name="notes" rows={3} maxLength={CAREERS_LIMITS.notes} className={input} onChange={event => setNotesCount(event.target.value.length)} aria-describedby="career-notes-count"/>
<span id="career-notes-count" className="text-right text-xs font-normal text-[#626B78]">{notesCount.toLocaleString()} / {CAREERS_LIMITS.notes.toLocaleString()} characters</span></label>
        <label className="flex items-start gap-3 text-sm leading-6 text-[#626B78]"><input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#038DCA]"/><span>I agree to the <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-(--brand-blue-accessible)! underline decoration-2 underline-offset-4 hover:text-[#10264A]! focus-visible:outline-2 focus-visible:outline-[#038DCA]">Privacy Policy</Link> and consent to the review and retention of my application for future opportunities. *</span></label>
        <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
        </fieldset>
        <div ref={widgetContainer} className="min-w-0"/>
        {verificationError && <p role="alert" className="text-sm text-red-700">{verificationError}</p>}
        {message && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{message}</p>}
        {applicationId && <div role="status" className="rounded-lg bg-[#EAF5FA] p-4 text-sm text-[#10264A]"><p className="font-semibold">Application received!</p><p className="mt-2 break-all">Reference: {applicationId}</p><p className="mt-2">Thank you for joining our talent network.</p></div>}
        <button type="submit" disabled={busy || !token} className="min-h-11 w-full md:w-auto rounded-lg bg-(--brand-blue-accessible) px-7 py-3 text-sm font-semibold text-white hover:bg-(--brand-blue-accessible-hover) disabled:cursor-not-allowed disabled:opacity-50">{busy ? 'Submitting application…' : uncertain ? 'Retry same application' : 'Submit Application'}</button>
      </form>
    </section>
  </main>;
}
