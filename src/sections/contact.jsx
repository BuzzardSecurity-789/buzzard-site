"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/enquirySchema";
import { sendEnquiry } from "@/app/actions/sendEnquiry";
import { contacts, serviceOptions, contactContent, contactForm } from "@/content/contacts";

const fieldClass =
  "w-full border border-accent-deep/[0.15] bg-mist px-[18px] py-[15px] font-sans text-[14px] text-body outline-none transition focus:border-accent focus:bg-white";

const contactIcons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden="true">
      <path
        fill="#25D366"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
      />
    </svg>
  ),
  gmail: (
    <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden="true">
      <path fill="#4285F4" d="M1.636 20.999h3.819v-9.273L0 7.636v11.727c0 .904.732 1.636 1.636 1.636z" />
      <path fill="#34A853" d="M18.545 20.999h3.819c.904 0 1.636-.732 1.636-1.636V7.636l-5.455 4.09z" />
      <path fill="#FBBC04" d="M18.545 4.637v7.09L24 7.636V5.455c0-2.023-2.309-3.178-3.927-1.964z" />
      <path fill="#EA4335" d="M5.455 11.727V4.637L12 9.545l6.545-4.908v7.09L12 16.636z" />
      <path fill="#C5221F" d="M0 5.455v2.181l5.455 4.091v-7.09L3.927 3.49C2.309 2.277 0 3.432 0 5.455z" />
    </svg>
  ),
};

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] uppercase tracking-[0.1em] text-muted-2">{label}</label>
      {children}
      {error && <span className="text-[12px] text-[#c0392b]">{error}</span>}
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(enquirySchema) });

  async function onSubmit(data) {
    setServerError("");
    const res = await sendEnquiry(data);
    if (res.ok) {
      setSent(true);
      reset();
    } else {
      setServerError(res.error || contactForm.fallbackError);
    }
  }

  return (
    <section
      id="contact"
      className="grid grid-cols-1 items-start gap-14 bg-white px-6 py-24 md:px-14 md:py-[130px] lg:grid-cols-2 lg:gap-[88px]"
    >
      <div>
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">{contactContent.eyebrow}</p>
        <h2 className="mb-6 font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {contactContent.title}
        </h2>
        <p className="mb-11 max-w-[440px] text-[15px] leading-[1.85] text-muted">
          {contactContent.body}
        </p>
        <div className="flex flex-col gap-[18px]">
          {contacts.map((ct,idx) => (
            <div
              key={idx}
              className="flex items-center gap-[18px] border border-accent-deep/10 bg-mist px-6 py-[22px]"
            >
              {contactIcons[ct.icon] ? (
                <div className="shrink-0">{contactIcons[ct.icon]}</div>
              ) : (
                <div className="w-7 font-mono text-[11px] tracking-[0.1em] text-accent-deep">{ct.num}</div>
              )}
              <div>
                <strong className="mb-[3px] block text-[13px] font-semibold uppercase tracking-[0.04em] text-ink">
                  {ct.label}
                </strong>
                <span className="text-[14px] text-muted">{ct.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[18px]">
        {sent ? (
          <div className="flex flex-col items-start gap-3.5 border border-accent-deep/[0.15] bg-mist px-10 py-12">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-deep to-accent text-[20px] text-white">
              ✓
            </span>
            <h3 className="font-serif text-[26px] font-normal text-ink">{contactForm.success.title}</h3>
            <p className="text-[14px] text-muted">{contactForm.success.body}</p>
            <button
              onClick={() => setSent(false)}
              className="cursor-pointer text-[13px] text-accent-deep underline"
            >
              {contactForm.success.again}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[18px]" noValidate>
            <div className="grid grid-cols-2 gap-[18px]">
              <Field label={contactForm.fields.firstName.label} error={errors.firstName?.message}>
                <input
                  type="text"
                  placeholder={contactForm.fields.firstName.placeholder}
                  className={fieldClass}
                  {...register("firstName")}
                />
              </Field>
              <Field label={contactForm.fields.lastName.label} error={errors.lastName?.message}>
                <input
                  type="text"
                  placeholder={contactForm.fields.lastName.placeholder}
                  className={fieldClass}
                  {...register("lastName")}
                />
              </Field>
            </div>
            <Field label={contactForm.fields.email.label} error={errors.email?.message}>
              <input
                type="email"
                placeholder={contactForm.fields.email.placeholder}
                className={fieldClass}
                {...register("email")}
              />
            </Field>
            <Field label={contactForm.fields.service.label} error={errors.service?.message}>
              <select className={fieldClass} defaultValue={serviceOptions[0]} {...register("service")}>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={contactForm.fields.message.label} error={errors.message?.message}>
              <textarea
                rows={4}
                placeholder={contactForm.fields.message.placeholder}
                className={`${fieldClass} resize-none`}
                {...register("message")}
              />
            </Field>

            {serverError && <p className="text-[13px] text-[#c0392b]">{serverError}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer self-start bg-gradient-to-br from-accent-deep to-accent px-9 py-[17px] text-[13px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_8px_26px_rgba(46,64,73,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
            >
              {isSubmitting ? contactForm.submittingLabel : contactForm.submitLabel}
            </button>
            <p className="mt-0.5 text-[12px] text-muted-2">
              {contactForm.footnote}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
