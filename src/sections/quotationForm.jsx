"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/enquirySchema";
import Icon from "@/components/icons";
import { sendEnquiry } from "@/actions/sendEnquiry";
import {  serviceOptions,  contactForm } from "@/content/contacts";


const fieldClass =
  "w-full border border-accent-deep/[0.15] bg-mist px-[18px] py-[15px] font-sans text-[14px] text-body outline-none transition focus:border-accent focus:bg-white";


function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[15px] uppercase tracking-[0.1em] text-muted-2">{label}</span>
      {children}
      {error && <span className="text-[12px] text-[#c0392b]">{error}</span>}
    </label>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(enquirySchema) });

  async function onSubmit(data) {
    setServerError("");
    const res = await sendEnquiry(data);
    if (res.ok) {
      setSent(true);
      reset();
    } else if (res.fieldErrors?.number?.[0]) {
      setError("number", { type: "server", message: res.fieldErrors.number[0] });
    } else {
      setServerError(res.error || contactForm.fallbackError);
    }
  }

  return (
    <section
      id="contact"
      className="grid grid-cols-1 items-start gap-14 bg-white px-6 py-24 md:px-14 md:py-[130px] lg:grid-cols-2 lg:gap-[88px]"
    >
      
      <div className="flex flex-col gap-[18px]">
        {sent ? (
          <div className="flex flex-col items-start gap-3.5 border border-accent-deep/15 bg-mist px-10 py-12">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-accent-deep to-accent text-[20px] text-white">
              <Icon name="check" />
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
            <Field label={contactForm.fields.number.label} error={errors.number?.message}>
              <input
                type="tel"
                placeholder={contactForm.fields.number.placeholder}
                className={fieldClass}
                {...register("number")}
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
  );
}
