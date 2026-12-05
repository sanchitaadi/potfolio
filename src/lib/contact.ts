/**
 * Contact form validation shared by the client form and the API route,
 * so both sides always enforce exactly the same rules.
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot — must stay empty. Real users never see this field. */
  company?: string;
}

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
  email: { max: 254 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: ContactField, raw: string): string | undefined {
  const value = raw.trim();

  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < CONTACT_LIMITS.name.min) return "Name looks a little short.";
      if (value.length > CONTACT_LIMITS.name.max) return `Keep it under ${CONTACT_LIMITS.name.max} characters.`;
      return undefined;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > CONTACT_LIMITS.email.max || !EMAIL_RE.test(value)) return "Please enter a valid email address.";
      return undefined;
    case "subject":
      if (!value) return "Please add a subject.";
      if (value.length < CONTACT_LIMITS.subject.min) return "Subject looks a little short.";
      if (value.length > CONTACT_LIMITS.subject.max) return `Keep it under ${CONTACT_LIMITS.subject.max} characters.`;
      return undefined;
    case "message":
      if (!value) return "Please write a message.";
      if (value.length < CONTACT_LIMITS.message.min)
        return `Tell me a bit more (at least ${CONTACT_LIMITS.message.min} characters).`;
      if (value.length > CONTACT_LIMITS.message.max) return `Keep it under ${CONTACT_LIMITS.message.max} characters.`;
      return undefined;
  }
}

export function validateContact(data: Record<ContactField, string>): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(data) as ContactField[]).forEach((field) => {
    const err = validateField(field, data[field] ?? "");
    if (err) errors[field] = err;
  });
  return errors;
}
