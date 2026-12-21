import { useRef, useState } from "react";

export default function useEnquiryForm() {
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

  return { formMessage, formStatus, isSubmitting, handleSubmit };
}
