import useEnquiryForm from "./useEnquiryForm.js";
import "./QuotationForm.css";

export default function QuotationForm() {
  const { formMessage, formStatus, isSubmitting, handleSubmit } = useEnquiryForm();

  return (
    <section className="weddings-quotation" id="request-quotation" aria-labelledby="quotation-heading">
      <h2 id="quotation-heading">Request a Quotation</h2>
      <form className="quotation-form" onSubmit={handleSubmit} aria-labelledby="quotation-heading" aria-busy={isSubmitting}>
        <fieldset className="quotation-fields" disabled={isSubmitting}>
          <input type="hidden" name="enquiryType" value="Weddings & events" />
          <div className="quotation-honeypot" aria-hidden="true">
            <label htmlFor="quotation-company-website">Leave this field empty</label>
            <input id="quotation-company-website" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" maxLength={200} />
          </div>
          <div className="quotation-name-row">
            <div className="quotation-field">
              <label className="quotation-label" htmlFor="quotation-first-name">First name (required)</label>
              <input id="quotation-first-name" name="firstName" type="text" placeholder="Enter Your First Name" autoComplete="given-name" maxLength={80} required />
            </div>
            <div className="quotation-field">
              <label className="quotation-label" htmlFor="quotation-last-name">Last name (required)</label>
              <input id="quotation-last-name" name="lastName" type="text" placeholder="Enter Your Last Name" autoComplete="family-name" maxLength={80} required />
            </div>
          </div>
          <div className="quotation-field">
            <label className="quotation-label" htmlFor="quotation-email">Email address (required)</label>
            <input id="quotation-email" name="email" type="email" placeholder="Your Email Address" autoComplete="email" maxLength={254} required />
          </div>
          <div className="quotation-field">
            <label className="quotation-label" htmlFor="quotation-message">Message (required)</label>
            <textarea id="quotation-message" name="message" placeholder="Message" rows={1} maxLength={5000} required />
          </div>
          <button className="quotation-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending Inquiry…" : "Send Inquiry"}
          </button>
        </fieldset>
        <p className={`quotation-message${formStatus ? ` is-${formStatus}` : ""}`} role={formStatus === "error" ? "alert" : "status"}>
          {formMessage}
        </p>
      </form>
    </section>
  );
}
