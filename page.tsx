"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";

type Service = {
  code: string;
  title: string;
  category: string;
  summary: string;
  requirements: string[];
  steps: string[];
  completion: string;
  primaryAction?: "apply" | "visit" | "value";
};

const services: Service[] = [
  {
    code: "10Y",
    title: "10-Year Golden Visa",
    category: "Golden Visa",
    summary: "Long-term UAE residency for qualifying property investors.",
    requirements: ["Passport scan", "Passport cover", "Current visa or Emirates ID (if any)", "Recent personal photograph", "Title deed or initial contract of sale", "NOC from the bank (if the property is mortgaged)", "Marriage certificate attested and translated into Arabic (if the property is shared by a spouse)", "Health insurance, or confirmation that you would like Golden Cube to arrange it", "National ID for applicants from Iran, Pakistan, Iraq, Libya, and Afghanistan"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "7–10 working days, subject to GDRFA approval.",
  },
  {
    code: "5Y",
    title: "5-Year Retirement Visa",
    category: "Golden Visa",
    summary: "A secure residency route for eligible retirees in Dubai.",
    requirements: ["Passport scan", "Passport cover", "Current visa or Emirates ID (if any)", "Recent personal photograph", "Title deed or initial contract of sale", "NOC from the bank (if the property is mortgaged)", "Marriage certificate attested and translated into Arabic (if the property is shared by a spouse)", "Health insurance, or confirmation that you would like Golden Cube to arrange it", "National ID for applicants from Iran, Pakistan, Iraq, Libya, and Afghanistan"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "7–10 working days, subject to GDRFA approval.",
  },
  {
    code: "DV",
    title: "Dependent Visa",
    category: "Golden Visa",
    summary: "Include your family in the Golden Visa.",
    requirements: ["Passport", "Passport cover", "Current residence visa and Emirates ID (if available), or entry visa", "Passport-sized photo", "Health insurance", "Sponsor’s passport, residence visa, and Emirates ID", "National ID for applicants from Iran, Pakistan, Iraq, Libya, or Afghanistan", "Spouse: marriage certificate attested by UAE MOFA, with Arabic translation", "Child below 18: birth certificate attested by UAE MOFA, with Arabic translation", "If the sponsor is the mother: NOC from the father issued by a UAE notary public", "Child above 18: birth certificate attested by UAE MOFA, with Arabic translation, plus an unmarried certificate or letter", "Parent: sponsor’s birth certificate attested by UAE MOFA, with Arabic translation"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "7–10 working days, subject to GDRFA approval.",
  },
  {
    code: "VV",
    title: "Visit Visa",
    category: "Visa Services",
    summary: "A guided application for sponsored family entry permits.",
    requirements: ["Passport", "Passport cover", "Current residence visa and Emirates ID (if available), or entry visa", "Passport-sized photo", "Health insurance", "Sponsor’s passport, residence visa, and physical Emirates ID", "National ID for applicants from Iran, Pakistan, Iraq, Libya, or Afghanistan", "Round-trip flight reservation", "Relationship documents, attested and translated into Arabic where applicable"],
    steps: ["Visit the Golden Cube centre with the physical Emirates ID", "Make the payment", "Golden Cube processes the request", "Track processing to completion"],
    completion: "48 hours, subject to GDRFA approval.",
    primaryAction: "visit",
  },
  {
    code: "VC",
    title: "Visa Cancellation",
    category: "Visa Services",
    summary: "Visa cancellation for 5- and 10-year property-owner visa holders and their dependents.",
    requirements: ["Physical Emirates ID"],
    steps: ["Visit the Golden Cube Centre with the physical Emirates ID", "Make the payment", "Golden Cube processes the request", "Track processing to completion"],
    completion: "48 hours, subject to GDRFA approval.",
    primaryAction: "visit",
  },
  {
    code: "PI",
    title: "Update Information — DLD",
    category: "DLD Services",
    summary: "Update passport and personal information in the DLD records.",
    requirements: ["Valid passport copy", "Current contact details", "Property title deed or initial contract of sale", "Emirates ID scan, if available"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "24 hours, subject to DLD approval.",
  },
  {
    code: "PG",
    title: "Update Information — GDRFA",
    category: "Visa Services",
    summary: "Update passport and personal information in the visa and GDRFA records.",
    requirements: ["Passport copy", "Previous passport, if the passport is being changed", "Current contact details", "Current residence visa", "Personal photograph"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "48 hours, subject to GDRFA approval.",
  },
  {
    code: "PV",
    title: "Property Valuation",
    category: "DLD Services",
    summary: "Know the true value of your property.",
    requirements: ["Passport or Emirates ID scan", "Title deed or initial contract of sale", "Inspection appointment details: date, time, address, and contact details"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive an estimated current property value within 3 hours", "Receive the payment link", "Arrange the property inspection", "Track processing to completion"],
    completion: "2 working days after the inspection, subject to DLD approval.",
    primaryAction: "value",
  },
  {
    code: "MI",
    title: "Medical Insurance",
    category: "Insurance Services",
    summary: "Obtain a policy tailored to your needs.",
    requirements: ["Passport", "Residence visa and Emirates ID", "Current contact details", "Medical Application Form for comprehensive insurance"],
    steps: ["Submit your details online and mention the desired benefits", "Golden Cube reviews the file", "Receive proposed plan options based on your request", "Receive your payment link", "Track processing to completion"],
    completion: "24 hours.",
  },
  {
    code: "AT",
    title: "Attestation",
    category: "Supporting Services",
    summary: "Prepare supporting documents for a complete submission.",
    requirements: ["The document requiring attestation"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "Depends on the attestations required for the submitted document.",
  },
  {
    code: "TR",
    title: "Translation",
    category: "Supporting Services",
    summary: "Prepare documents for official Arabic-language use.",
    requirements: ["The document requiring Arabic translation", "Reference documents containing the Arabic names of people mentioned in the document"],
    steps: ["Submit your details online", "Golden Cube reviews the file", "Receive your payment link", "Track processing to completion"],
    completion: "6 hours.",
  },
];

const processSteps = [
  ["01", "Check eligibility", "Answer a few service-specific questions."],
  ["02", "Submit documents", "Upload the documents your case requires."],
  ["03", "Review & payment", "Our team reviews the file and issues your payment link."],
  ["04", "Track progress", "See every update from submission to completion."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [surface, setSurface] = useState<"site" | "portal" | "admin">("site");
  const [modal, setModal] = useState<"eligibility" | "apply" | "track" | "signin" | "service" | null>(null);
  const [selectedService, setSelectedService] = useState<Service>(services[0]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const openService = (service: Service) => {
    setSelectedService(service);
    setModal("service");
  };

  if (surface === "portal") {
    return <CustomerPortal onBack={() => setSurface("site")} onAdmin={() => setSurface("admin")} />;
  }

  if (surface === "admin") {
    return <AdminPortal onBack={() => setSurface("site")} onCustomerView={() => setSurface("portal")} />;
  }

  return (
    <main>
      <div className="announcement">
        <span>DLD-authorized service center</span>
        <span className="announcement-divider" />
        <span>One Central, Dubai World Trade Centre</span>
      </div>

      <header className="site-header">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Golden Cube home">
          <Image src="/golden-cube-logo.png" alt="Golden Cube" width={108} height={58} priority />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("services")}>Services</button>
          <button onClick={() => scrollTo("journey")}>How it works</button>
          <button onClick={() => { setModal("track"); setMenuOpen(false); }}>Track application</button>
          <button onClick={() => scrollTo("contact")}>Contact us</button>
        </nav>
        <div className="header-actions">
          <button className="language-button" aria-label="Change language">EN</button>
          <button className="text-button" onClick={() => setModal("signin")}>Sign in</button>
          <button className="primary-button small" onClick={() => setModal("apply")}>Apply online</button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />

        <div className="hero-content page-shell">
          <div className="hero-copy">
            <p className="eyebrow light">Residency services, made clear</p>
            <h1>Dubai residency,<br /><span>handled with certainty.</span></h1>
            <p className="hero-description">
              Check your eligibility, submit your documents, and track every step through one trusted digital experience.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => setModal("eligibility")}>Check eligibility <span>↗</span></button>
              <button className="outline-button" onClick={() => setModal("apply")}>Apply online <span>→</span></button>
            </div>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <strong>7–10</strong>
              <span>Working days<br />end-to-end</span>
            </div>
            <div className="trust-item">
              <strong>DLD</strong>
              <span>Authorized<br />service center</span>
            </div>
            <div className="trust-item">
              <strong>Golden Visa</strong>
              <span>Official service<br />channel</span>
            </div>
          </div>
        </div>

        <div className="hero-service-bar page-shell">
          {services.slice(0, 5).map((service) => (
            <button key={service.title} onClick={() => openService(service)}>
              <span className="service-code">{service.code}</span>
              <span>{service.title}</span>
              <span className="service-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="services-section section-space" id="services">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Golden Cube services</p>
              <h2>Everything you need.<br />One guided journey.</h2>
            </div>
            <p>
              Start with the service you need. We show the exact requirements for your case, not a generic checklist.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title} style={{ animationDelay: `${index * 60}ms` }}>
                <div className="service-card-top">
                  <span className="service-card-code">{service.code}</span>
                  <span className="service-category">{service.category}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <button onClick={() => openService(service)}>View service <span>→</span></button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journey-section section-space" id="journey">
        <div className="page-shell journey-layout">
          <div className="journey-intro">
            <p className="eyebrow light">A simpler process</p>
            <h2>From first check<br />to final approval.</h2>
            <p>No repeated forms. No unclear handovers. Your application stays visible at every stage.</p>
            <button className="outline-button" onClick={() => setModal("apply")}>Start your application <span>→</span></button>
          </div>
          <div className="journey-steps">
            {processSteps.map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <b>↗</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-section section-space" id="portal">
        <div className="page-shell portal-layout">
          <div className="portal-copy">
            <p className="eyebrow">Your Golden Cube account</p>
            <h2>One clear view of every application.</h2>
            <p>
              Track progress, upload updated documents, view invoices, and keep every notification in one secure place.
            </p>
            <ul>
              <li><span>✓</span> Live application status</li>
              <li><span>✓</span> Documents and invoices</li>
              <li><span>✓</span> Payment and notification history</li>
            </ul>
            <button className="dark-button" onClick={() => setSurface("portal")}>Open customer portal <span>→</span></button>
          </div>

          <div className="dashboard-preview" aria-label="Customer portal preview">
            <div className="preview-topbar">
              <div>
                <span className="preview-mark">GC</span>
                <strong>My applications</strong>
              </div>
              <span className="preview-avatar">AM</span>
            </div>
            <div className="preview-body">
              <div className="preview-welcome">
                <div>
                  <span>Good morning</span>
                  <h3>Your application is moving forward.</h3>
                </div>
                <span className="status-pill">In progress</span>
              </div>
              <div className="preview-stats">
                <div><span>Active applications</span><strong>01</strong></div>
                <div><span>Documents uploaded</span><strong>08</strong></div>
                <div><span>Pending actions</span><strong>01</strong></div>
              </div>
              <div className="application-card">
                <div className="application-title">
                  <div><span>GV</span></div>
                  <div><strong>10-Year Golden Visa</strong></div>
                  <b>View details →</b>
                </div>
                <div className="progress-track">
                  {[
                    ["Submitted", true],
                    ["DLD approval", true],
                    ["Visa processing", true],
                    ["Completed", false],
                  ].map(([label, active]) => (
                    <div className={active ? "active" : ""} key={String(label)}>
                      <span />
                      <small>{label}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta" id="contact">
        <div className="page-shell">
          <div>
            <p className="eyebrow light">Speak with our team</p>
            <h2>Not sure where to start?</h2>
            <p>Book a video call or visit us at One Central, Dubai World Trade Centre.</p>
          </div>
          <div className="contact-actions">
            <button className="primary-button">Book a video call <span>↗</span></button>
            <a href="tel:+971044040440">+971 4 404 0440</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <Image src="/golden-cube-logo.png" alt="Golden Cube" width={125} height={67} />
            <p>Your trusted path to residency and property services in Dubai.</p>
          </div>
          <div><strong>Services</strong><a>Golden Visa</a><a>DLD Services</a><a>Visa Services</a><a>Support Services</a></div>
          <div><strong>Company</strong><a>About us</a><a>Contact</a><a>Blogs</a><a>Book a video call</a></div>
          <div><strong>Contact</strong><a href="mailto:team@goldencube.ae">team@goldencube.ae</a><a href="tel:+971044040440">+971 4 404 0440</a><span>Office 22, The Offices 2<br />One Central, Dubai World Trade Centre, Dubai</span></div>
        </div>
        <div className="page-shell footer-bottom">
          <span>© 2026 Golden Cube. All rights reserved.</span>
          <div><a>Privacy Policy</a><a>Refund Policy</a><a>Terms & Conditions</a></div>
        </div>
      </footer>

      <div className="mobile-quick-actions" aria-label="Quick contact actions">
        <a href="tel:+971044040440">Call</a>
        <a href="https://wa.me/971044040440">WhatsApp</a>
        <a href="mailto:team@goldencube.ae">Email</a>
      </div>

      {modal === "signin" && (
        <SignInModal onClose={() => setModal(null)} onSuccess={() => { setModal(null); setSurface("portal"); }} />
      )}
      {modal === "eligibility" && (
        <EligibilityModal onClose={() => setModal(null)} onApply={(service) => { setSelectedService(service); setModal("apply"); }} />
      )}
      {modal === "apply" && (
        <ApplicationModal selectedService={selectedService} onClose={() => setModal(null)} />
      )}
      {modal === "track" && (
        <TrackingModal onClose={() => setModal(null)} onPortal={() => { setModal(null); setSurface("portal"); }} />
      )}
      {modal === "service" && (
        <ServiceModal
          service={selectedService}
          onClose={() => setModal(null)}
          onCheck={() => setModal("eligibility")}
          onApply={() => setModal("apply")}
        />
      )}
    </main>
  );
}

function ModalShell({
  children,
  onClose,
  size = "regular",
}: {
  children: ReactNode;
  onClose: () => void;
  size?: "regular" | "wide";
}) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`modal-panel ${size === "wide" ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close dialog">×</button>
        {children}
      </section>
    </div>
  );
}

function SignInModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [sent, setSent] = useState(false);
  const [identifier, setIdentifier] = useState("aseel@example.com");

  return (
    <ModalShell onClose={onClose}>
      <div className="modal-brand"><span>GC</span><strong>Golden Cube</strong></div>
      <p className="eyebrow">Secure customer access</p>
      <h2>{sent ? "Enter your access code" : "Welcome back"}</h2>
      <p className="modal-lead">
        {sent
          ? `We sent a six-digit code to ${identifier}.`
          : "Sign in using your email address or CMP number. No password required."}
      </p>
      {!sent ? (
        <form className="modal-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <label>Email address or CMP number<input value={identifier} onChange={(event) => setIdentifier(event.target.value)} required /></label>
          <button className="dark-button" type="submit">Send secure code <span>→</span></button>
        </form>
      ) : (
        <form className="modal-form" onSubmit={(event) => { event.preventDefault(); onSuccess(); }}>
          <label>One-time code<input className="otp-input" defaultValue="482913" inputMode="numeric" maxLength={6} required /></label>
          <button className="dark-button" type="submit">Open my account <span>→</span></button>
          <button className="link-button" type="button" onClick={() => setSent(false)}>Use a different email or CMP number</button>
        </form>
      )}
      <p className="security-note"><span>✓</span> Your application and document data stays protected.</p>
    </ModalShell>
  );
}

function EligibilityModal({ onClose, onApply }: { onClose: () => void; onApply: (service: Service) => void }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service>(services[0]);
  const [propertyValue, setPropertyValue] = useState("2500000");
  const [answer, setAnswer] = useState("yes");
  const needsReview = service.code === "10Y" && Number(propertyValue) < 2_000_000;

  return (
    <ModalShell onClose={onClose} size="wide">
      <div className="checker-header">
        <div>
          <p className="eyebrow">Eligibility checker</p>
          <h2>{step === 3 ? "Your eligibility result" : "Find the right service"}</h2>
        </div>
        <span className="step-count">{Math.min(step + 1, 3)} / 3</span>
      </div>
      <div className="modal-progress"><span style={{ width: `${Math.min(((step + 1) / 3) * 100, 100)}%` }} /></div>

      {step === 0 && (
        <div className="checker-step">
          <h3>What would you like to apply for?</h3>
          <div className="choice-grid">
            {services.slice(0, 4).map((item) => (
              <button className={service.title === item.title ? "choice-card selected" : "choice-card"} key={item.title} onClick={() => setService(item)}>
                <span>{item.code}</span><strong>{item.title}</strong><small>{item.category}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="checker-step">
          {service.code === "10Y" ? (
            <>
              <h3>What is the current value of your Dubai property?</h3>
              <label className="amount-field"><span>AED</span><input type="number" value={propertyValue} onChange={(event) => setPropertyValue(event.target.value)} /></label>
              <p className="field-help">Enter the total value shown on the title deed or approved valuation.</p>
            </>
          ) : service.code === "5Y" ? (
            <>
              <h3>Are you 55 years of age or older?</h3>
              <div className="binary-choice"><button className={answer === "yes" ? "selected" : ""} onClick={() => setAnswer("yes")}>Yes</button><button className={answer === "no" ? "selected" : ""} onClick={() => setAnswer("no")}>No</button></div>
            </>
          ) : service.code === "DV" ? (
            <>
              <h3>Does the sponsor hold an active UAE residence visa?</h3>
              <div className="binary-choice"><button className={answer === "yes" ? "selected" : ""} onClick={() => setAnswer("yes")}>Yes</button><button className={answer === "no" ? "selected" : ""} onClick={() => setAnswer("no")}>No</button></div>
            </>
          ) : (
            <>
              <h3>Is the visitor&apos;s passport valid for at least six months?</h3>
              <div className="binary-choice"><button className={answer === "yes" ? "selected" : ""} onClick={() => setAnswer("yes")}>Yes</button><button className={answer === "no" ? "selected" : ""} onClick={() => setAnswer("no")}>No</button></div>
            </>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="checker-step">
          <h3>Are your supporting documents ready?</h3>
          <p className="step-description">You can still continue if something is missing. We will show the exact checklist before submission.</p>
          <div className="binary-choice"><button className={answer === "yes" ? "selected" : ""} onClick={() => setAnswer("yes")}>Yes, ready</button><button className={answer === "no" ? "selected" : ""} onClick={() => setAnswer("no")}>Not yet</button></div>
        </div>
      )}

      {step === 3 && (
        <div className={needsReview || answer === "no" ? "result-card review" : "result-card eligible"}>
          <span className="result-icon">{needsReview || answer === "no" ? "i" : "✓"}</span>
          <div>
            <small>{needsReview || answer === "no" ? "Case review recommended" : "Initial criteria met"}</small>
            <h3>{service.title}</h3>
            <p>
              {needsReview || answer === "no"
                ? "Your case needs a quick review by the Golden Cube team before submission. You can still send your details online."
                : "Based on your answers, you meet the initial requirements. Complete the application to receive a formal document review."}
            </p>
          </div>
        </div>
      )}

      <div className="modal-actions">
        {step > 0 && step < 3 && <button className="secondary-button" onClick={() => setStep((value) => value - 1)}>Back</button>}
        {step < 3 ? (
          <button className="dark-button" onClick={() => setStep((value) => value + 1)}>Continue <span>→</span></button>
        ) : (
          <><button className="secondary-button" onClick={() => setStep(0)}>Check another service</button><button className="dark-button" onClick={() => onApply(service)}>Apply now <span>→</span></button></>
        )}
      </div>
      <p className="disclaimer">This tool provides an initial indication only. Final eligibility is confirmed after document review.</p>
    </ModalShell>
  );
}

function ApplicationModal({ selectedService, onClose }: { selectedService: Service; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(selectedService);
  const [form, setForm] = useState({ name: "Aseel Al Maisari", email: "aseel@example.com", mobile: "+971 50 123 4567" });
  const [files, setFiles] = useState<string[]>([]);
  const [terms, setTerms] = useState(false);
  const labels = ["Service", "Applicant", "Documents", "Review"];

  return (
    <ModalShell onClose={onClose} size="wide">
      {step < 4 ? (
        <>
          <div className="checker-header">
            <div><p className="eyebrow">Online application</p><h2>Start a new application</h2></div>
            <span className="step-count">Step {step + 1} of 4</span>
          </div>
          <div className="application-stepper">
            {labels.map((label, index) => <div className={index <= step ? "active" : ""} key={label}><span>{index + 1}</span><small>{label}</small></div>)}
          </div>

          {step === 0 && (
            <div className="checker-step compact">
              <h3>Select your service</h3>
              <div className="select-service-list">
                {services.map((item) => (
                  <button className={service.title === item.title ? "selected" : ""} key={item.title} onClick={() => setService(item)}>
                    <span>{item.code}</span><div><strong>{item.title}</strong><small>{item.category}</small></div><b>✓</b>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="checker-step compact">
              <h3>Applicant details</h3>
              <p className="step-description">We will create your customer profile automatically when you submit.</p>
              <div className="form-grid">
                <label className="full">Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
                <label>Email address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
                <label>Mobile number<input value={form.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value })} /></label>
                <label>Nationality<select defaultValue="Yemeni"><option>Yemeni</option><option>Emirati</option><option>Saudi</option><option>British</option><option>Other</option></select></label>
                <label>Current location<select defaultValue="Inside UAE"><option>Inside UAE</option><option>Outside UAE</option></select></label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="checker-step compact">
              <h3>Upload supporting documents</h3>
              <p className="step-description">Checklist for {service.title}. You can add updated documents later from your account.</p>
              <div className="document-checklist">
                {service.requirements.slice(0, 6).map((item, index) => (
                  <div key={item}><span>{index + 1}</span><strong>{item}</strong><small>{files[index] || "PDF, JPG or PNG · Max 10 MB"}</small><label>Choose file<input type="file" onChange={(event) => { const next = [...files]; next[index] = event.target.files?.[0]?.name || ""; setFiles(next); }} /></label></div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="checker-step compact">
              <h3>Review your application</h3>
              <div className="review-grid">
                <div><small>Selected service</small><strong>{service.title}</strong></div>
                <div><small>Applicant</small><strong>{form.name}</strong></div>
                <div><small>Email</small><strong>{form.email}</strong></div>
                <div><small>Documents added</small><strong>{files.filter(Boolean).length} of {Math.min(service.requirements.length, 6)}</strong></div>
              </div>
              <label className="terms-check"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} /><span>I confirm the information is correct and agree to the Terms & Conditions and Privacy Policy.</span></label>
            </div>
          )}

          <div className="modal-actions">
            {step > 0 && <button className="secondary-button" onClick={() => setStep((value) => value - 1)}>Back</button>}
            <button className="dark-button" onClick={() => setStep((value) => value + 1)} disabled={step === 3 && !terms}>{step === 3 ? "Submit application" : "Continue"} <span>→</span></button>
          </div>
        </>
      ) : (
        <div className="success-state">
          <span className="success-mark">✓</span>
          <p className="eyebrow">Application received</p>
          <h2>We have your submission.</h2>
          <p>Your application is now under initial review. A customer profile has been created using {form.email}.</p>
          <div className="reference-box"><span>Temporary reference</span><strong>GC-140726-0184</strong><small>Your CMP number will appear once processing starts.</small></div>
          <button className="dark-button" onClick={onClose}>Return to website <span>→</span></button>
        </div>
      )}
    </ModalShell>
  );
}

function TrackingModal({ onClose, onPortal }: { onClose: () => void; onPortal: () => void }) {
  const [tracked, setTracked] = useState(false);
  const handleSubmit = (event: FormEvent) => { event.preventDefault(); setTracked(true); };

  return (
    <ModalShell onClose={onClose} size="wide">
      <p className="eyebrow">Application tracking</p>
      <h2>Track your application</h2>
      <p className="modal-lead">Enter the email address and CMP number linked to your application.</p>
      <form className="tracking-form" onSubmit={handleSubmit}>
        <label>Email address<input type="email" defaultValue="aseel@example.com" required /></label>
        <label>CMP number<input defaultValue="CMP-2401875" required /></label>
        <button className="dark-button" type="submit">Track status <span>→</span></button>
      </form>
      {tracked && (
        <div className="tracking-result">
          <div className="tracking-title"><div><span>GV</span><div><small>CMP-2401875</small><strong>10-Year Golden Visa</strong></div></div><b>In progress</b></div>
          <div className="tracking-timeline">
            {[
              ["Application submitted", "08 Jul 2026", true],
              ["Documents reviewed", "09 Jul 2026", true],
              ["DLD approval", "11 Jul 2026", true],
              ["Visa processing", "Updated today", true],
              ["Visa issued", "Pending", false],
            ].map(([title, date, active], index) => (
              <div className={active ? "active" : ""} key={String(title)}><span>{active ? "✓" : index + 1}</span><div><strong>{title}</strong><small>{date}</small></div></div>
            ))}
          </div>
          <button className="secondary-button full-button" onClick={onPortal}>Open full application details</button>
        </div>
      )}
    </ModalShell>
  );
}

function ServiceModal({ service, onClose, onCheck, onApply }: { service: Service; onClose: () => void; onCheck: () => void; onApply: () => void }) {
  const primaryLabel = service.primaryAction === "visit" ? "Visit us" : service.primaryAction === "value" ? "Check the value" : "Apply online";

  return (
    <ModalShell onClose={onClose} size="wide">
      <div className="service-modal-head">
        <span>{service.code}</span>
        <div><p className="eyebrow">{service.category}</p><h2>{service.title}</h2><p>{service.summary}</p></div>
      </div>
      <div className="service-detail-grid">
        <div><h3>What you will need</h3>{service.requirements.map((item) => <p key={item}><span>✓</span>{item}</p>)}</div>
        <div><h3>What happens next</h3><ol>{service.steps.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol></div>
      </div>
      <div className="service-note"><strong>Typical completion</strong><span>{service.completion}</span></div>
      <div className="modal-actions">{service.primaryAction !== "visit" && <button className="secondary-button" onClick={onCheck}>{service.primaryAction === "value" ? "Check the value" : "Check eligibility"}</button>}<button className="dark-button" onClick={onApply}>{primaryLabel} <span>→</span></button></div>
    </ModalShell>
  );
}

type PortalTab = "overview" | "applications" | "documents" | "invoices" | "notifications" | "profile";

function CustomerPortal({ onBack, onAdmin }: { onBack: () => void; onAdmin: () => void }) {
  const [tab, setTab] = useState<PortalTab>("overview");
  const [notice, setNotice] = useState("");
  const tabs: [PortalTab, string, string][] = [
    ["overview", "OV", "Overview"], ["applications", "AP", "Applications"], ["documents", "DC", "Documents"],
    ["invoices", "IN", "Invoices & payments"], ["notifications", "NT", "Notifications"], ["profile", "PF", "My profile"],
  ];

  return (
    <main className="workspace-shell">
      <aside className="workspace-sidebar">
        <button className="workspace-logo" onClick={onBack}><Image src="/golden-cube-logo.png" alt="Golden Cube" width={102} height={55} /></button>
        <nav>{tabs.map(([key, code, label]) => <button className={tab === key ? "active" : ""} key={key} onClick={() => setTab(key)}><span>{code}</span>{label}{key === "notifications" && <b>3</b>}</button>)}</nav>
        <div className="sidebar-help"><span>?</span><strong>Need help?</strong><small>Talk to your Golden Cube coordinator.</small><button>Contact support</button></div>
        <button className="back-to-site" onClick={onBack}>← Back to website</button>
      </aside>
      <section className="workspace-main">
        <header className="workspace-header"><div><button className="mobile-workspace-back" onClick={onBack}>←</button><span>Customer portal</span></div><div><button className="admin-preview-link" onClick={onAdmin}>Admin preview</button><button className="workspace-notification">3</button><span className="user-avatar">AM</span><div className="user-meta"><strong>Aseel Al Maisari</strong><small>CMP-2401875</small></div></div></header>
        <div className="workspace-content">
          {tab === "overview" && <PortalOverview onTab={setTab} />}
          {tab === "applications" && <PortalApplications />}
          {tab === "documents" && <PortalDocuments />}
          {tab === "invoices" && <PortalInvoices onRefund={() => setNotice("Refund request started. The request form will be synced to CRM when backend integration is connected.")} />}
          {tab === "notifications" && <PortalNotifications />}
          {tab === "profile" && <PortalProfile onSave={() => setNotice("Profile updates saved in this front-end preview.")} />}
        </div>
      </section>
      {notice && <div className="toast"><span>✓</span>{notice}<button onClick={() => setNotice("")}>×</button></div>}
    </main>
  );
}

function PortalOverview({ onTab }: { onTab: (tab: PortalTab) => void }) {
  return (
    <>
      <div className="workspace-title"><div><p>Tuesday, 14 July 2026</p><h1>Good morning, Aseel.</h1><span>Your application is moving forward. Here is what needs your attention.</span></div><button className="dark-button" onClick={() => onTab("applications")}>New application <span>+</span></button></div>
      <div className="attention-banner"><span>!</span><div><strong>One action is required</strong><p>Your updated passport copy is needed to continue visa processing.</p></div><button onClick={() => onTab("documents")}>Upload document →</button></div>
      <div className="portal-stats"><article><span>Active applications</span><strong>01</strong><small>1 in visa processing</small></article><article><span>Completed services</span><strong>03</strong><small>Across your account</small></article><article><span>Documents</span><strong>08</strong><small>1 update requested</small></article><article><span>Payments</span><strong>Paid</strong><small>Last updated 12 Jul</small></article></div>
      <section className="portal-block"><div className="block-title"><div><p className="eyebrow">Current application</p><h2>10-Year Golden Visa</h2></div><button onClick={() => onTab("applications")}>View full details →</button></div><div className="application-summary"><div className="application-summary-top"><div><span className="service-card-code">GV</span><div><strong>Property Investor Golden Visa</strong><small>CMP-2401875 · Submitted 08 Jul 2026</small></div></div><span className="status-pill">In progress</span></div><div className="large-progress">{[["Submitted", "08 Jul", true], ["DLD approval", "11 Jul", true], ["Visa processing", "Current stage", true], ["Medical & EID", "Upcoming", false], ["Completed", "Pending", false]].map(([title, date, active]) => <div className={active ? "active" : ""} key={String(title)}><span>✓</span><strong>{title}</strong><small>{date}</small></div>)}</div></div></section>
      <div className="portal-two-column"><section className="portal-block compact-block"><div className="block-title"><h2>Recent documents</h2><button onClick={() => onTab("documents")}>View all</button></div>{["Passport Copy.pdf", "Title Deed.pdf", "Emirates ID.pdf"].map((name, index) => <div className="mini-row" key={name}><span>PDF</span><div><strong>{name}</strong><small>{index === 1 ? "Approved 10 Jul 2026" : "Uploaded 08 Jul 2026"}</small></div><b>{index === 0 ? "Update needed" : "Verified"}</b></div>)}</section><section className="portal-block compact-block"><div className="block-title"><h2>Latest notifications</h2><button onClick={() => onTab("notifications")}>View all</button></div>{["Your DLD approval is complete", "Payment received successfully", "Document update requested"].map((name, index) => <div className="notification-row" key={name}><span>{index === 2 ? "!" : "✓"}</span><div><strong>{name}</strong><small>{index === 0 ? "Today, 09:42" : `${index + 9} Jul 2026`}</small></div></div>)}</section></div>
    </>
  );
}

function PortalApplications() {
  return <><div className="workspace-title"><div><p>My account</p><h1>Applications</h1><span>All online and in-person applications linked to your profile.</span></div><button className="dark-button">New application <span>+</span></button></div><section className="portal-block"><div className="filter-row"><button className="active">All <span>4</span></button><button>In progress <span>1</span></button><button>Completed <span>3</span></button></div>{[["10-Year Golden Visa", "CMP-2401875", "Visa processing", "In progress"], ["Property Valuation", "CMP-2310448", "Completed 18 Dec 2025", "Completed"], ["Medical Insurance", "CMP-2308712", "Completed 04 Oct 2025", "Completed"], ["Update Information", "CMP-2301224", "Completed 12 May 2025", "Completed"]].map(([name, cmp, stage, status], index) => <div className="data-row application-row" key={cmp}><span className="row-icon">{index === 0 ? "GV" : index === 1 ? "PV" : index === 2 ? "MI" : "PI"}</span><div><strong>{name}</strong><small>{cmp}</small></div><div><small>Current stage</small><strong>{stage}</strong></div><b className={status === "Completed" ? "complete" : "progress"}>{status}</b><button>View →</button></div>)}</section></>;
}

function PortalDocuments() {
  return <><div className="workspace-title"><div><p>My account</p><h1>Documents</h1><span>View submitted files and upload requested updates.</span></div><label className="upload-button">Upload document<input type="file" /></label></div><section className="portal-block"><div className="document-toolbar"><div><button className="active">All documents</button><button>Update requested</button><button>Verified</button></div><input placeholder="Search documents" /></div>{[["Passport Copy.pdf", "10-Year Golden Visa", "Update needed", "08 Jul 2026"], ["Title Deed.pdf", "10-Year Golden Visa", "Verified", "08 Jul 2026"], ["Emirates ID.pdf", "10-Year Golden Visa", "Verified", "08 Jul 2026"], ["Personal Photo.jpg", "10-Year Golden Visa", "Verified", "08 Jul 2026"], ["Valuation Certificate.pdf", "Property Valuation", "Verified", "18 Dec 2025"]].map(([name, service, status, date]) => <div className="data-row document-row" key={name}><span className="row-icon">{name.endsWith("jpg") ? "JPG" : "PDF"}</span><div><strong>{name}</strong><small>{service}</small></div><div><small>Uploaded</small><strong>{date}</strong></div><b className={status === "Verified" ? "complete" : "attention"}>{status}</b><button>{status === "Update needed" ? "Replace" : "Download"} →</button></div>)}</section></>;
}

function PortalInvoices({ onRefund }: { onRefund: () => void }) {
  return <><div className="workspace-title"><div><p>My account</p><h1>Invoices & payments</h1><span>View payment status, receipts, and service invoices.</span></div><button className="secondary-button" onClick={onRefund}>Request a refund</button></div><div className="portal-stats invoice-stats"><article><span>Total paid</span><strong>AED 9,752.02</strong><small>Across 1 current application</small></article><article><span>Outstanding</span><strong>AED 0.00</strong><small>No payment required</small></article><article><span>Payment status</span><strong>Paid</strong><small>Updated 12 Jul 2026</small></article></div><section className="portal-block"><div className="block-title"><h2>Payment history</h2><button>Download statement</button></div>{[["INV-2026-01875", "10-Year Golden Visa", "AED 9,752.02", "Paid", "12 Jul 2026"], ["INV-2025-01022", "Property Valuation", "AED 4,500.00", "Paid", "16 Dec 2025"]].map(([invoice, service, amount, status, date]) => <div className="data-row invoice-row" key={invoice}><span className="row-icon">AED</span><div><strong>{invoice}</strong><small>{service}</small></div><div><small>Paid on</small><strong>{date}</strong></div><strong>{amount}</strong><b className="complete">{status}</b><button>Receipt ↓</button></div>)}</section></>;
}

function PortalNotifications() {
  return <><div className="workspace-title"><div><p>My account</p><h1>Notifications</h1><span>A complete log of your application and payment updates.</span></div><button className="secondary-button">Mark all as read</button></div><section className="portal-block notification-list">{[["Application update", "Your 10-Year Golden Visa has moved to Visa Processing.", "Today, 09:42", true], ["Document requested", "Please upload an updated passport copy to continue processing.", "13 Jul 2026, 14:20", true], ["Payment received", "We received AED 9,752.02 for invoice INV-2026-01875.", "12 Jul 2026, 11:04", true], ["DLD approval complete", "Your DLD approval has been completed successfully.", "11 Jul 2026, 16:18", false], ["Welcome to Golden Cube", "Your customer profile has been created.", "08 Jul 2026, 10:31", false]].map(([title, message, date, unread], index) => <div className={unread ? "notification-item unread" : "notification-item"} key={String(title)}><span>{index === 1 ? "!" : "✓"}</span><div><strong>{title}</strong><p>{message}</p><small>{date}</small></div><button>•••</button></div>)}</section></>;
}

function PortalProfile({ onSave }: { onSave: () => void }) {
  return <><div className="workspace-title"><div><p>My account</p><h1>Profile</h1><span>Keep your personal details accurate across applications.</span></div></div><section className="portal-block profile-block"><div className="profile-head"><span>AM</span><div><strong>Aseel Al Maisari</strong><small>Customer since May 2025 · CMP-2401875</small></div></div><div className="form-grid profile-form"><label className="full">Full name<input defaultValue="Aseel Al Maisari" /></label><label>Email address<input defaultValue="aseel@example.com" disabled /><small>Contact support to update</small></label><label>Mobile number<input defaultValue="+971 50 123 4567" disabled /><small>Contact support to update</small></label><label>Nationality<select defaultValue="Yemeni"><option>Yemeni</option><option>Other</option></select></label><label>Current location<select defaultValue="Dubai, UAE"><option>Dubai, UAE</option><option>Outside UAE</option></select></label><label>Date of birth<input type="date" defaultValue="1992-04-18" /></label><label>Preferred language<select defaultValue="English"><option>English</option><option>Arabic</option></select></label></div><button className="dark-button" onClick={onSave}>Save profile changes</button></section></>;
}

const adminCustomers = [
  ["Aseel Al Maisari", "aseel@example.com", "CMP-2401875", "10-Year Golden Visa", "Visa processing", "In progress"],
  ["Omar Al Hashmi", "omar.h@example.com", "CMP-2401872", "Dependent Visa", "Documents review", "Action needed"],
  ["Sarah Williams", "sarah.w@example.com", "CMP-2401866", "Property Valuation", "DLD processing", "In progress"],
  ["Mohammed Khan", "mkhan@example.com", "CMP-2401859", "Medical Insurance", "Completed", "Completed"],
  ["Lina Haddad", "lina.h@example.com", "CMP-2401853", "Visa Cancellation", "Submitted", "New"],
];

function AdminPortal({ onBack, onCustomerView }: { onBack: () => void; onCustomerView: () => void }) {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => adminCustomers.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase())), [search]);
  return <main className="admin-shell"><aside className="workspace-sidebar admin-sidebar"><button className="workspace-logo" onClick={onBack}><Image src="/golden-cube-logo.png" alt="Golden Cube" width={102} height={55} /></button><span className="admin-label">Administration</span><nav><button className="active"><span>DB</span>Dashboard</button><button><span>CU</span>Customers</button><button><span>AP</span>Applications<b>18</b></button><button><span>DC</span>Documents<b>7</b></button><button><span>RF</span>Refund requests<b>3</b></button><button><span>CM</span>Content manager</button><button><span>ST</span>Settings</button></nav><button className="back-to-site" onClick={onBack}>← Back to website</button></aside><section className="workspace-main"><header className="workspace-header"><div><button className="mobile-workspace-back" onClick={onBack}>←</button><span>Golden Cube Administration</span></div><div><button className="admin-preview-link" onClick={onCustomerView}>Customer preview</button><span className="user-avatar">SA</span><div className="user-meta"><strong>System Admin</strong><small>Full access</small></div></div></header><div className="workspace-content"><div className="workspace-title"><div><p>Operations snapshot · 14 July 2026</p><h1>Good morning, Salman.</h1><span>Here is what is happening across Golden Cube today.</span></div><button className="dark-button">Create application <span>+</span></button></div><div className="portal-stats admin-stats"><article><span>New applications</span><strong>18</strong><small>+12% this week</small></article><article><span>In processing</span><strong>47</strong><small>Across all services</small></article><article><span>Actions required</span><strong>07</strong><small>Documents or approvals</small></article><article><span>Completed today</span><strong>12</strong><small>92% within SLA</small></article></div><div className="admin-grid"><section className="portal-block admin-pipeline"><div className="block-title"><div><p className="eyebrow">Application pipeline</p><h2>Current workload</h2></div><button>View report →</button></div>{[["Submitted", 18, 74], ["Under review", 12, 49], ["DLD processing", 9, 37], ["Visa processing", 17, 70], ["Medical & EID", 6, 25], ["Completed today", 12, 49]].map(([label, value, width]) => <div className="pipeline-row" key={String(label)}><span>{label}</span><div><i style={{ width: `${width}%` }} /></div><strong>{value}</strong></div>)}</section><section className="portal-block admin-actions"><div className="block-title"><h2>Priority actions</h2><button>View all</button></div>{[["7", "Documents awaiting review", "Oldest: 3 hours"], ["3", "Refund requests pending", "Oldest: 2 days"], ["5", "Paid applications to approve", "Within SLA"], ["2", "Overdue CRM updates", "Needs attention"]].map(([count, title, meta], index) => <div key={String(title)}><span className={index === 3 ? "alert" : ""}>{count}</span><div><strong>{title}</strong><small>{meta}</small></div><button>→</button></div>)}</section></div><section className="portal-block customer-table"><div className="block-title table-title"><div><p className="eyebrow">Customer master view</p><h2>Recent customers</h2></div><div><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email or CMP" /><button>Filters</button></div></div><div className="table-head"><span>Customer</span><span>Application</span><span>Current stage</span><span>Status</span><span /></div>{filtered.map(([name, email, cmp, application, stage, status]) => <div className="customer-row" key={cmp}><div><span>{name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><div><strong>{name}</strong><small>{email} · {cmp}</small></div></div><strong>{application}</strong><span>{stage}</span><b className={status === "Completed" ? "complete" : status === "Action needed" ? "attention" : "progress"}>{status}</b><button onClick={onCustomerView}>Open →</button></div>)}</section></div></section></main>;
}
