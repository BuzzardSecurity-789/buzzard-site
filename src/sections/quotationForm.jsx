"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/enquirySchema";
import { sendEnquiry } from "@/actions/sendEnquiry";
<<<<<<< HEAD
import { serviceOptions, contactForm } from "@/content/contacts";

const fieldClass =
  "w-full min-w-0 border border-accent-deep/[0.15] bg-mist px-[18px] py-[15px] font-sans text-[14px] text-body outline-none transition focus:border-accent focus:bg-white";

function Field({ label, error, children }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
=======
import { contacts, serviceOptions, contactContent, contactForm } from "@/content/contacts";
import Link from "next/link";

const fieldClass =
  "w-full border border-accent-deep/[0.15] bg-mist px-[18px] py-[15px] font-sans text-[14px] text-body outline-none transition focus:border-accent focus:bg-white";

const contactIcons = {
  whatsapp: <Link 
  href="https://wa.me/923334054012"
  target="_blank"
  >
  <i className="ri-whatsapp-fill text-[40px] leading-none text-[#25D366]" aria-hidden="true" />
  </Link>,
  gmail: (
    <Link href="mailto:buzzardlahore@gmail.com"
    target="_blank" 
    >
    <svg viewBox="52 42 88 66" className="h-[30px] w-10" aria-hidden="true">
      <path fill="#4285F4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34A853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#FBBC04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#EA4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#C5221F" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
    </Link>
  ),
  headOffice: (
    <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
      <rect x="6" y="24" width="11" height="31" fill="#2E75B6" />
      <rect x="47" y="24" width="11" height="31" fill="#2E75B6" />
      <rect x="20" y="8" width="24" height="47" fill="#1F3864" />
      <rect x="25" y="14" width="4" height="4" fill="#fff" />
      <rect x="35" y="14" width="4" height="4" fill="#fff" />
      <rect x="25" y="23" width="4" height="4" fill="#fff" />
      <rect x="35" y="23" width="4" height="4" fill="#fff" />
      <rect x="25" y="32" width="4" height="4" fill="#fff" />
      <rect x="35" y="32" width="4" height="4" fill="#fff" />
      <rect x="28" y="45" width="8" height="10" fill="#fff" />
      <rect x="3" y="55" width="58" height="4" fill="#2E75B6" />
    </svg>
  ),
  subOffice: (
    <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
      <rect x="8" y="28" width="21" height="26" fill="#2E75B6" />
      <rect x="11" y="32" width="4" height="4" fill="#fff" />
      <rect x="17" y="32" width="4" height="4" fill="#fff" />
      <rect x="23" y="32" width="4" height="4" fill="#fff" />
      <rect x="11" y="40" width="4" height="4" fill="#fff" />
      <rect x="17" y="40" width="4" height="4" fill="#fff" />
      <rect x="23" y="40" width="4" height="4" fill="#fff" />
      <path d="M34 20 49 8v46H34Z" fill="#1F3864" />
      <rect x="5" y="54" width="54" height="4" fill="#2E75B6" />
    </svg>
  ),
};

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-2">
>>>>>>> develop
      <label className="text-[15px] uppercase tracking-[0.1em] text-muted-2">{label}</label>
      {children}
      {error && <span className="text-[12px] text-[#c0392b]">{error}</span>}
    </div>
  );
}

<<<<<<< HEAD
export default function ContactForm() {
=======
export default function Contact() {
>>>>>>> develop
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
<<<<<<< HEAD
    <div className="mx-auto flex w-full min-w-0 max-w-[720px] flex-col gap-[18px] px-6 py-12 md:px-14">
      {sent ? (
        <div className="flex flex-col items-start gap-3.5 border border-accent-deep/[0.15] bg-mist px-6 py-10 sm:px-10 sm:py-12">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-deep to-accent text-[20px] text-white">
            <i className="ri-check-line" aria-hidden="true" />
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
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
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
            className="w-full cursor-pointer bg-gradient-to-br from-accent-deep to-accent px-9 py-[17px] text-[13px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_8px_26px_rgba(46,64,73,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 sm:w-auto sm:self-start"
          >
            {isSubmitting ? contactForm.submittingLabel : contactForm.submitLabel}
          </button>
          <p className="mt-0.5 text-[12px] text-muted-2">{contactForm.footnote}</p>
        </form>
      )}
    </div>
=======
    <section
      id="contact"
      className="grid grid-cols-1 items-start gap-14 bg-white px-6 py-24 md:px-14 md:py-[130px] lg:grid-cols-2 lg:gap-[88px]"
    >
      
      <div className="flex flex-col gap-[18px]">
        {sent ? (
          <div className="flex flex-col items-start gap-3.5 border border-accent-deep/15 bg-mist px-10 py-12">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-accent-deep to-accent text-[20px] text-white">
              <i className="ri-check-line" aria-hidden="true" />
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
              className="cursor-pointer self-start bg-linear-to-br from-accent-deep to-accent px-9 py-[17px] text-[13px] font-semibold uppercase tracking-widest text-white shadow-[0_8px_26px_rgba(46,64,73,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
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
>>>>>>> develop
  );
}
