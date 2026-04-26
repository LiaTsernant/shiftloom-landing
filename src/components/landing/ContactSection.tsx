'use client';

import { useState } from "react";
import { SectionSeparator } from "@/components/ui/section-separator";

// The shape of the controlled form — every field is a plain string.
type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

// Partial<FormState> means every key is optional — errors only exist for invalid fields.
type Errors = Partial<FormState>;

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder: string;
  error?: string;
  type?: string;
  as?: "input" | "textarea"; // lets the same component render either an <input> or <textarea>
};

// A single reusable field component shared by all four form inputs.
// `as: Tag` renames the `as` prop to `Tag` so it can be used as a JSX element directly.
const Field = ({ id, label, value, onChange, placeholder, error, type = "text", as: Tag = "input" }: FieldProps) => (
  <div className="sl-field">
    <label htmlFor={id}>{label}</label>
    {Tag === "textarea"
      ? <textarea id={id} placeholder={placeholder} value={value} onChange={onChange} aria-label={label} />
      : <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} aria-label={label} />
    }
    {/* Only render the error message element when there is an error string. */}
    {error && <div className="sl-field-error">{error}</div>}
  </div>
);

const ContactSection = () => {
  // Controlled form — React owns the values; every keystroke updates state.
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  // status drives what the submit button shows and whether the success screen appears.
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // Returns an object with one entry per invalid field.
  // An empty return value means the form is valid.
  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Name is required";
    // Regex checks for a basic email pattern: something@something.something
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (form.message.length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    // Abort early and show inline errors if validation failed.
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStatus("sending");
    try {
      // POST the form data as JSON to a Next.js API route (src/app/api/contact/route.ts).
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      // Network failure (no internet, server down, etc.)
      setStatus("error");
    }
  };

  // Returns an onChange handler pre-bound to a specific field name.
  // Also clears that field's error as soon as the user starts typing again.
  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors(er => ({ ...er, [field]: undefined }));
  };

  return (
    <section className="sl-contact">
      <SectionSeparator className="absolute top-0 left-0 right-0" />

      <div className="sl-contact-inner">

        <div className="sl-contact-heading">
          <h1 className="sl-contact-h1">
            Contact<br />Us
            <span className="accent" />
          </h1>
          <p className="sl-contact-sub">
            We read every message.<br />
            Expect a reply within 2 business days.
          </p>
        </div>

        {status === "success" ? (
          <div className="sl-contact-form sl-contact-success">
            <div className="sl-contact-success-eyebrow">Message received</div>
            <div className="sl-contact-success-title">We've received your message</div>
            <div className="sl-contact-success-body">You'll hear back within 2 business days.</div>
          </div>
        ) : (
          <div className="sl-contact-form">

            <Field id="contact-name" label="Your Name" placeholder="Jane Smith" value={form.name} onChange={set("name")} error={errors.name} />
            <Field id="contact-email" label="Your Email" placeholder="jane@company.com" value={form.email} onChange={set("email")} error={errors.email} type="email" />
            <Field id="contact-subject" label="Subject" placeholder="What's this about?" value={form.subject} onChange={set("subject")} error={errors.subject} />
            <Field id="contact-message" label="Message" placeholder="Tell us what's on your mind…" value={form.message} onChange={set("message")} error={errors.message} as="textarea" />

            <div className="sl-submit-row">
              {status === "error" && (
                <span className="sl-submit-status error">Something went wrong — try again</span>
              )}
              {status !== "error" && <span />}
              <button
                className="sl-submit-btn"
                onClick={handleSubmit}
                disabled={status === "sending"}
                aria-label={status === "sending" ? "Sending" : "Send message"}
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default ContactSection;
