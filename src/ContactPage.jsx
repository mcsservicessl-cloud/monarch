import { useRef, useState } from "react";
import contactBanner from "./assets/home-gal1.jpg";
import patternImage from "./assets/pattern.png";
import "./ContactPage.css";

function ContactIcon({ kind }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "location" ? (
        <>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : kind === "email" ? (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : (
        <path d="m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c0 3-2 5-5 4C9 19 5 15 3 8 2 5 4 3 7 3Z" />
      )}
    </svg>
  );
}

export default function ContactPage() {
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInFlight = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submissionInFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    submissionInFlight.current = true;
    setIsSubmitting(true);
    setFormMessage("");
    setFormStatus("");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/contact.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("The enquiry service is unavailable.");
      }
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setFormStatus("error");
        setFormMessage(typeof result.message === "string" ? result.message : "We could not send your enquiry. Please try again later or contact us by phone or email.");
        return;
      }
      form.reset();
      setFormStatus("success");
      setFormMessage("Thank you! Your enquiry has been sent to the Grand Monarch team.");
    } catch (error) {
      setFormStatus("error");
      setFormMessage(error.name === "AbortError"
        ? "We could not confirm whether your enquiry was sent. Please contact us by phone or email."
        : "We could not send your enquiry. Please check your connection, try again later, or email info@grandmonarch.lk.");
    } finally {
      window.clearTimeout(timeoutId);
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-banner" aria-label="Grand Monarch building">
        <img src={contactBanner} alt="Grand Monarch building and entrance" />
      </section>
      <div className="contact-decoration" aria-hidden="true">
        <img src={patternImage} alt="" />
      </div>

      <section className="contact-section" aria-labelledby="contact-page-heading">
        <div className="contact-heading">
          <h1 id="contact-page-heading">Connect With Grand Monarch</h1>
        </div>
        <div className="contact-grid">
          <div className="contact-info" aria-label="Contact information">
            <div className="contact-info-item">
              <ContactIcon kind="location" />
              <p>Address - 527/7 Borella<br />Road, Thalawathugoda</p>
            </div>
            <div className="contact-info-item">
              <ContactIcon kind="phone" />
              <p><a href="tel:+94112776611">(+94) 112 776 611</a></p>
            </div>
            <div className="contact-info-item">
              <ContactIcon kind="phone" />
              <p><a href="tel:+94744115689">0744115689</a> / <a href="tel:+94770122334">0770122334</a></p>
            </div>
            <div className="contact-info-item">
              <ContactIcon kind="email" />
              <p><a href="mailto:info@grandmonarch.lk">Info@Grandmonarch.Lk</a></p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <span className="contact-form-eyebrow">YOUR ENQUIRY</span>
              <h2 id="contact-form-heading">How can we help?</h2>
              <p>Tell us about your celebration, dining plans, or next visit.</p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-heading" aria-describedby="contact-form-required" aria-busy={isSubmitting}>
              <p className="contact-form-required-note" id="contact-form-required">Fields marked <span className="contact-required">*</span> are required.</p>
              <fieldset className="contact-form-fields" disabled={isSubmitting}>
              <div className="contact-form-honeypot" aria-hidden="true">
                <label htmlFor="contact-company-website">Leave this field empty</label>
                <input id="contact-company-website" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" maxLength={200} />
              </div>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-first-name">First Name</label>
                  <input id="contact-first-name" name="firstName" type="text" placeholder="Your first name" autoComplete="given-name" maxLength={80} />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="contact-last-name">Last Name</label>
                  <input id="contact-last-name" name="lastName" type="text" placeholder="Your last name" autoComplete="family-name" maxLength={80} />
                </div>
              </div>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="contact-email">Email <span className="contact-required" aria-hidden="true">*</span></label>
                  <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="contact-mobile">Mobile <span className="contact-optional">(optional)</span></label>
                  <input id="contact-mobile" name="mobile" type="tel" placeholder="Your mobile number" autoComplete="tel" maxLength={40} />
                </div>
              </div>
              <div className="contact-form-group">
                <label htmlFor="contact-enquiry-type">I’m interested in</label>
                <select id="contact-enquiry-type" name="enquiryType" defaultValue="General enquiry">
                  <option>General enquiry</option>
                  <option>Weddings &amp; events</option>
                  <option>Dynasty dining</option>
                  <option>Private dining</option>
                  <option>Patisserie</option>
                </select>
              </div>
              <div className="contact-form-group">
                <label htmlFor="contact-message">Your Message <span className="contact-required" aria-hidden="true">*</span></label>
                <textarea id="contact-message" name="message" placeholder="Share a few details about what you have in mind…" maxLength={5000} required />
              </div>
              <div className="contact-form-actions">
                <button type="submit" className="contact-submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? "Sending enquiry…" : "Send enquiry"}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
                </button>
                <p className="contact-email-note">Your enquiry will be sent directly to the Grand Monarch team.</p>
              </div>
              </fieldset>
              <p className={`contact-form-message${formStatus ? ` is-${formStatus}` : ""}`} role={formStatus === "error" ? "alert" : "status"}>{formMessage}</p>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-map" aria-label="Grand Monarch location map">
        <iframe
          title="Grand Monarch location in Thalawathugoda"
          src="https://www.google.com/maps?q=527%2F7%20Borella%20Road%2C%20Thalawathugoda%2C%20Sri%20Lanka&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}
