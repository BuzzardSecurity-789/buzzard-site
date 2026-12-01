"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/enquirySchema";
import { sendEnquiry } from "@/actions/sendEnquiry";
import { serviceOptions, contactForm } from "@/content/contacts";
import { Button, Icon } from "@/components";

const fieldClass =
  "w-full rounded-xl border border-line-2 bg-bg-2 px-4 py-3.5 text-text outline-none transition placeholder:text-dim focus:border-accent focus:ring-4 focus:ring-accent/12";

function Field({ label, error, full = false, children }) {
  return (
    <label className={`grid gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
      {error && <span className="text-[13px] text-error">{error}</span>}
    </label>
  );
}

export default function QuotationForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const { fields } = contactForm;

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

  const panel = "rounded-[28px] border border-line-2 bg-panel p-[clamp(1.6rem,4vw,2.4rem)]";

  if (sent) {
    return (
      <div className={`${panel} flex flex-col items-start gap-3.5`}>
        <span className="grid size-12 place-items-center rounded-full bg-grad text-white">
          <Icon name="check" className="size-5" />
        </span>
        <h2 className="text-2xl">{contactForm.success.title}</h2>
        <p className="text-muted">{contactForm.success.body}</p>
        <button onClick={() => setSent(false)} className="cursor-pointer text-sm text-accent underline underline-offset-4">
          {contactForm.success.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={`${panel} grid gap-4.5 sm:grid-cols-2`}>
      <Field label={fields.firstName.label} error={errors.firstName?.message}>
        <input type="text" placeholder={fields.firstName.placeholder} className={fieldClass} {...register("firstName")} />
      </Field>
      <Field label={fields.lastName.label} error={errors.lastName?.message}>
        <input type="text" placeholder={fields.lastName.placeholder} className={fieldClass} {...register("lastName")} />
      </Field>
      <Field label={fields.email.label} error={errors.email?.message} full>
        <input type="email" placeholder={fields.email.placeholder} className={fieldClass} {...register("email")} />
      </Field>
      <Field label={fields.number.label} error={errors.number?.message} full>
        <input type="tel" placeholder={fields.number.placeholder} className={fieldClass} {...register("number")} />
      </Field>
      <Field label={fields.service.label} error={errors.service?.message} full>
        <span className="relative">
          <select className={`${fieldClass} cursor-pointer appearance-none pr-10`} defaultValue={serviceOptions[0]} {...register("service")}>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </span>
      </Field>
      <Field label={fields.message.label} error={errors.message?.message} full>
        <textarea placeholder={fields.message.placeholder} className={`${fieldClass} min-h-32.5 resize-y`} {...register("message")} />
      </Field>

      {serverError && <p className="text-sm text-error sm:col-span-2">{serverError}</p>}

      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <small className="text-dim">{contactForm.footnote}</small>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? contactForm.submittingLabel : contactForm.submitLabel}
        </Button>
      </div>
    </form>
  );
}
