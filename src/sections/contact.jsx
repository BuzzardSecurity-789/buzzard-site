<<<<<<< HEAD
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/enquirySchema";
import { sendEnquiry } from "@/actions/sendEnquiry";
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
=======
import { contacts, contactContent } from "@/content/contacts";
import Link from "next/link";
import Image from "next/image";

const contactIcons = {
  whatsapp: (
    <Link href="https://wa.me/923334054012" target="_blank">
      <i
        className="ri-whatsapp-fill text-[40px] leading-none text-[#25D366]"
        aria-hidden="true"
      />
    </Link>
  ),
  gmail: (
    <Link href="mailto:buzzardlahore@gmail.com" target="_blank">
      <Image src="/images/gmail.webp" height={50} width={40} alt="" />
>>>>>>> develop
    </Link>
  ),
  headOffice: (
    <Image src="/images/headOffice.png" height={50} width={60} alt="" />
  ),
  subOffice: (
    <Image src="/images/subOffice.jpg" height={50} width={60} alt="" />
  ),
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-wrap items-start gap-14 bg-white px-6 py-24 md:px-14 md:py-[130px] lg:gap-[88px]"
    >
      <div className="w-[1000px]">
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">
          {contactContent.eyebrow}
        </p>
        <h2 className="mb-6 font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {contactContent.title}
        </h2>
        <p className="mb-11 max-w-[440px] text-[15px] leading-[1.85] text-muted">
          {contactContent.body}
        </p>
        <div className="flex flex-wrap gap-[18px]">
          {contacts.map((ct, idx) => (
            <div
              key={idx}
              className="flex w-full items-center gap-[18px] border border-accent-deep/10 bg-mist px-6 py-[22px] sm:w-[calc(50%-9px)]"
            >
              {contactIcons[ct.icon] ? (
                <div className="shrink-0 transition-transform duration-200 hover:translate-y-2">
                  {contactIcons[ct.icon]}
                </div>
              ) : (
                <div className="w-7 font-mono text-[11px] tracking-[0.1em] text-accent-deep">
                  {ct.num}
                </div>
              )}
              <div>
                <strong className="mb-[3px] block text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                  {ct.label}
                </strong>
                <span className="text-[15px]">{ct.value}</span>
                {ct.mapUrl && (
                  <a
                    href={ct.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-1 text-[13px] text-accent-deep underline underline-offset-4 transition hover:text-accent"
                  >
                    <i className="ri-map-pin-2-fill" aria-hidden="true" />
                    {ct.mapLabel}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
