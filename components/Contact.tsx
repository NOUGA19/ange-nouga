"use client";

import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { portfolio } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { SectionHeading } from "./SectionHeading";
import { SocialLinks } from "./SocialLinks";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { lang, t } = usePreferences();
  const ui = portfolio.ui[lang].contact;
  const { identity } = portfolio;

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(identity.email);
    } catch {
      // Repli pour les navigateurs sans API Clipboard.
      const input = document.createElement("textarea");
      input.value = identity.email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  }

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSent(false);
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = ui.errRequired;
    if (!form.email.trim()) next.email = ui.errRequired;
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = ui.errEmail;
    if (!form.message.trim()) next.message = ui.errRequired;
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = encodeURIComponent(`${ui.subjectPrefix} ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const whatsappHref = `https://wa.me/${identity.whatsappNumber}`;

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent ${
      hasError ? "border-red-500" : "border-border"
    }`;

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={ui.eyebrow} title={ui.title} subtitle={ui.subtitle} />

        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact direct */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted">
              {ui.direct}
            </p>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent-strong" />
                <a href={`mailto:${identity.email}`} className="break-all hover:text-accent-strong">
                  {identity.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent-strong" />
                <a
                  href={`tel:+${identity.whatsappNumber}`}
                  className="hover:text-accent-strong"
                >
                  {identity.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent-strong" />
                <span>{t(identity.location)}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent-strong" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? ui.copied : ui.copy}
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-4 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                {ui.whatsapp}
              </a>
            </div>

            <SocialLinks className="mt-6" />
          </div>

          {/* Formulaire */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl border border-border bg-card p-6"
          >
            <h3 className="mb-5 text-lg font-bold tracking-tight">{ui.formTitle}</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                  {ui.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                  {ui.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                  {ui.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-strong px-5 py-3 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" />
              {ui.send}
            </button>

            <p role="status" className="mt-4 min-h-5 text-sm text-accent-strong">
              {sent ? ui.sentNote : ""}
            </p>
          </form>
        </div>
      </div>

      {/* Notification visuelle « Copié ! » */}
      {copied ? (
        <div
          role="status"
          className="animate-toast fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent/40 bg-card px-4 py-2 text-sm font-medium shadow-xl"
        >
          <Check className="h-4 w-4 text-accent-strong" />
          {ui.copied}
        </div>
      ) : null}
    </section>
  );
}
