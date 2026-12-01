export const phone = {
  display: "+92 333 4054012",
  tel: "tel:+923334054012",
  whatsapp: "https://wa.me/923334054012",
};

export const email = "buzzardlahore@gmail.com";

export const contactContent = {
  eyebrow: "Get in touch",
  title: "Start with a",
  accent: "conversation.",
  body: "Whether you need a quote, a consultation, or have questions about how we can protect what matters most — we respond within 1 hour.",
  mapTitle: "Buzzard Security sub office location",
  mapEmbed: "https://maps.google.com/maps?q=31.4621079%2C74.2458394&z=15&output=embed",
};

export const contacts = [
  { icon: "phone", label: "Call or WhatsApp", value: phone.display, href: phone.whatsapp, external: true },
  { icon: "mail", label: "Email", value: email, href: `mailto:${email}` },
  { icon: "mapPin", label: "Head Office", value: "99-A Judicial Phase-II, Raiwind Road, Lahore" },
  {
    icon: "office",
    label: "Sub Office",
    value: "40-A Ali Town, Raiwind Road, Lahore",
    mapUrl: "https://maps.google.com/maps?q=31.4621079%2C74.2458394&z=17&hl=en",
    mapLabel: "View on Google Maps →",
  },
];

export const contactForm = {
  fields: {
    firstName: { label: "First name", placeholder: "Ali" },
    lastName: { label: "Last name", placeholder: "Khan" },
    email: { label: "Email address", placeholder: "you@company.com" },
    number: { label: "Phone number", placeholder: "+92 3xx xxxxxxx" },
    service: { label: "Service needed" },
    message: { label: "Message", placeholder: "Describe your site, number of guards, shift timings…" },
  },
  submitLabel: "Send enquiry →",
  submittingLabel: "Sending…",
  footnote: "Free, no-obligation consultation · We reply within 1 hour.",
  fallbackError: "Something went wrong. Please try again or call us.",
  success: {
    title: "Enquiry sent",
    body: "Thank you — our team will reply within 1 hour.",
    again: "Send another enquiry",
  },
};

export const serviceOptions = [
  "Armed Guard Services",
  "VIP Personal Protection",
  "Residential Security",
  "Building & Facility Security",
  "Event Security",
  "Not sure — I need advice",
];
