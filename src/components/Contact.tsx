"use client";

import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/Icons";
import { activeSocials, contact, profile } from "@/data/portfolio";
import {
  CONTACT_LIMITS,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

const INITIAL_VALUES: Record<ContactField, string> = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  function handleChange(field: ContactField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
    if (submitState.status === "error" || submitState.status === "success") {
      setSubmitState({ status: "idle" });
    }
  }

  function handleBlur(field: ContactField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validateContact(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: ContactErrors }
        | null;

      if (!res.ok || !data?.ok) {
        if (data?.errors) setErrors(data.errors);
        setSubmitState({
          status: "error",
          message:
            data?.error ||
            "Could not send your message right now. Please reach out directly via email.",
        });
        return;
      }

      setSubmitState({ status: "success" });
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please check your connection or send an email directly.",
      });
    }
  }

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    values.subject || "Portfolio Inquiry",
  )}&body=${encodeURIComponent(
    values.message ? `${values.message}\n\n— ${values.name} (${values.email})` : "",
  )}`;

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-line-soft bg-ink-2/60 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-emerald/[0.08] blur-[150px]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          id="contact-heading"
          index="05"
          label="Contact"
          lines={contact.heading}
          accentLine={1}
          aside={<p className="text-sm leading-relaxed text-muted">{contact.text}</p>}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Direct Channels */}
          <Reveal delay={0.08} className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-line bg-card/80 p-7 sm:p-8">
              <p className="label-mono text-emerald">Direct Channels</p>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-paper">
                Let&apos;s start a conversation.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Open to full-stack opportunities, collaborations, and interesting product ideas.
              </p>

              <div className="mt-7 space-y-3">
                {activeSocials.map((social) => {
                  const isEmail = social.key === "email";
                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      className="group flex items-center justify-between rounded-2xl border border-line-soft bg-ink-2/90 px-4 py-3.5 transition-all duration-300 hover:border-emerald/50"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-emerald">
                          <SocialIcon name={social.key} size={17} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-paper">{social.label}</p>
                          {social.handle && (
                            <p className="text-xs text-muted">{social.handle}</p>
                          )}
                        </div>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right Column — Validated Contact Form */}
          <Reveal delay={0.14} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-line bg-card/85 p-7 sm:p-10"
            >
              {/* Honeypot field — hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="label-mono mb-2 block text-paper/85">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.name.max}
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={`w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-paper placeholder:text-muted/60 transition-colors focus:outline-none ${
                      errors.name
                        ? "border-red-400/70 focus:border-red-400"
                        : "border-line focus:border-emerald"
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="label-mono mb-2 block text-paper/85">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={CONTACT_LIMITS.email.max}
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={`w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-paper placeholder:text-muted/60 transition-colors focus:outline-none ${
                      errors.email
                        ? "border-red-400/70 focus:border-red-400"
                        : "border-line focus:border-emerald"
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label htmlFor="contact-subject" className="label-mono mb-2 block text-paper/85">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.subject.max}
                  placeholder="Project inquiry, collaboration, opportunity..."
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  onBlur={() => handleBlur("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className={`w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-paper placeholder:text-muted/60 transition-colors focus:outline-none ${
                    errors.subject
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-line focus:border-emerald"
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="contact-message" className="label-mono block text-paper/85">
                    Message
                  </label>
                  <span className="label-mono text-[10px] text-muted">
                    {values.message.length}/{CONTACT_LIMITS.message.max}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={CONTACT_LIMITS.message.max}
                  placeholder="Tell me about your project, timeline, or idea..."
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`w-full resize-y rounded-xl border bg-ink-2 px-4 py-3 text-sm text-paper placeholder:text-muted/60 transition-colors focus:outline-none ${
                    errors.message
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-line focus:border-emerald"
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {submitState.status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald/40 bg-emerald/10 p-4 text-sm text-paper"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                  <p>Thank you! Your message has been delivered. I&apos;ll get back to you soon.</p>
                </div>
              )}

              {submitState.status === "error" && (
                <div
                  role="alert"
                  className="mt-5 space-y-2 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
                    <p>{submitState.message}</p>
                  </div>
                  <div className="pl-7">
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald underline underline-offset-4 hover:text-paper"
                    >
                      Open in your email app ({profile.email})
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="btn-glow inline-flex items-center gap-2.5 rounded-full bg-emerald px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={14} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
