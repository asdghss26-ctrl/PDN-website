import { useState, type FocusEvent, type FormEvent } from "react";
import type { ContactFormConfig } from "../lib/sections";

type Field = "name" | "contact" | "message";
type Errors = Partial<Record<Field, string>>;
type Touched = Partial<Record<Field, boolean>>;

interface Values {
  name: string;
  contact: string;
  message: string;
}

const EMPTY: Values = { name: "", contact: "", message: "" };

function validate(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  if (field === "name" && !value) return "Enter your name.";
  if (field === "contact") {
    const digits = value.replace(/\D/g, "").length;
    const email = /^\S+@\S+\.\S+$/.test(value);
    if (!value) return "Enter a phone number or email address.";
    if (digits < 7 && !email) return "Enter a valid phone number or email address.";
  }
  if (field === "message" && !value) return "Tell us about the lift you need.";
  return undefined;
}

export function ContactForm({ config }: { config: ContactFormConfig | null }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (!config?.endpoint) return null;

  function setField(field: Field, value: string) {
    setValues((now) => ({ ...now, [field]: value }));
    if (touched[field]) setErrors((now) => ({ ...now, [field]: validate(field, value) }));
    if (status === "error" || status === "sent") setStatus("idle");
  }

  function onBlur(field: Field, e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setTouched((now) => ({ ...now, [field]: true }));
    setErrors((now) => ({ ...now, [field]: validate(field, e.target.value) }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    (Object.keys(values) as Field[]).forEach((field) => {
      const message = validate(field, values[field]);
      if (message) next[field] = message;
    });
    setTouched({ name: true, contact: true, message: true });
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const response = await fetch(config!.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setValues(EMPTY);
      setTouched({});
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div>
        <label htmlFor="enquiry-name" className="block text-sm font-semibold">
          Name
        </label>
        <input
          id="enquiry-name"
          className="field mt-2"
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          onBlur={(e) => onBlur("name", e)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "enquiry-name-error" : undefined}
        />
        {errors.name && (
          <p id="enquiry-name-error" className="mt-1.5 text-sm text-[#8c1818]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-contact" className="block text-sm font-semibold">
          Phone number or email address
        </label>
        <input
          id="enquiry-contact"
          className="field mt-2"
          value={values.contact}
          onChange={(e) => setField("contact", e.target.value)}
          onBlur={(e) => onBlur("contact", e)}
          aria-invalid={errors.contact ? true : undefined}
          aria-describedby={errors.contact ? "enquiry-contact-error" : undefined}
        />
        {errors.contact && (
          <p id="enquiry-contact-error" className="mt-1.5 text-sm text-[#8c1818]">
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-semibold">
          About your lift
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          className="field mt-2"
          value={values.message}
          onChange={(e) => setField("message", e.target.value)}
          onBlur={(e) => onBlur("message", e)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
        />
        {errors.message && (
          <p id="enquiry-message-error" className="mt-1.5 text-sm text-[#8c1818]">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="border border-[#8c1818]/40 p-3 text-sm text-[#8c1818]">
          The enquiry could not be sent. Check your connection and try again.
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="border border-primary/40 bg-surface p-3 text-sm text-ink">
          Your enquiry was sent.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="doors justify-self-start">
        {status === "sending" ? "Sending enquiry" : "Request a quote"}
      </button>
    </form>
  );
}
