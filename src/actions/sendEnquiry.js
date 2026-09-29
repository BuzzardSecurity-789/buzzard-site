"use server";

import nodemailer from "nodemailer";
import { enquirySchema } from "@/lib/enquirySchema";

export async function sendEnquiry(data) {

  const parsed = enquirySchema.safeParse(data);

  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the form and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const to = process.env.CONTACT_EMAIL || "hasnainjaved508@gmail.com";
  const { firstName, lastName, email, service, message } = parsed.data;

  try {
    // Gmail SMTP. GMAIL_USER = your gmail address,
    // GMAIL_APP_PASSWORD = a 16-char App Password (NOT your login password).
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Buzzard Security" <${process.env.GMAIL_USER}>`,
      to,
      replyTo: email,
      subject: `New enquiry: ${service} — ${firstName} ${lastName}`,
      text: [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Service: ${service}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New enquiry</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return { ok: true };
  } catch (err) {
    console.error("[enquiry] failed:", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
