import { services } from "./services";

export const siteUrl = "https://www.buzzardsecurity.com";
export const siteName = "Buzzard Security (Pvt) Ltd";

export const pageSeo = {
  services: {
    title: "Security Guard Services in Lahore",
    description:
      "Armed guard services, VIP personal protection, residential and building security in Lahore. Licensed, ex-military trained guards deployed 24/7 across Pakistan.",
    path: "/services",
  },
  team: {
    title: "Leadership Team – Ex-Military Experts",
    description:
      "Meet the leadership behind Buzzard Security, led by Major Shaukat Ali (R). Ex-military officers managing armed guards and VIP protection in Lahore.",
    path: "/team",
  },
  about: {
    title: "About Us – Message from the CEO",
    description:
      "About Buzzard Security (Pvt) Ltd, a licensed security company in Lahore. Read our CEO's message on armed guards, event security and executive protection.",
    path: "/about-us",
  },
  contact: {
    title: "Contact Us – 24/7 Phone & WhatsApp",
    description:
      "Contact Buzzard Security in Lahore. Call or WhatsApp +92 333 4054012, email buzzardlahore@gmail.com, or visit our Raiwind Road offices. We reply within 1 hour.",
    path: "/contact",
  },
  quotation: {
    title: "Free Security Guard Quotation",
    description:
      "Request a free, no-obligation quotation for security guards, VIP protection or building security in Lahore. Itemised pricing reviewed by a senior officer.",
    path: "/quotation",
  },
};

export const defaultSeo = {
  title: "Security Company in Lahore | Buzzard Security Services",
  description:
    "Licensed security company in Lahore: armed guards, VIP protection, bank, residential & corporate security. Ex-military teams, 24/7. Free quote in 24 hours.",
};

const ogImage = {
  url: "/images/slide1.jpeg",
  width: 1200,
  height: 894,
  alt: "Buzzard Security armed guards in Lahore",
};

// Next.js replaces (not merges) nested openGraph/twitter objects per page,
// so every page gets the full set.
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName,
      title,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SecurityService",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  alternateName: "Buzzard Security",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/slide1.jpeg`,
  description:
    "Licensed private security company in Lahore providing armed guards, VIP protection, residential, bank, corporate and event security with ex-military personnel.",
  telephone: "+923334054012",
  email: "buzzardlahore@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "99 A, Judicial Phase-II, Raiwind Road",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  location: [
    {
      "@type": "Place",
      name: "Head Office",
      address: {
        "@type": "PostalAddress",
        streetAddress: "99 A, Judicial Phase-II, Raiwind Road",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
    },
    {
      "@type": "Place",
      name: "Sub Office",
      address: {
        "@type": "PostalAddress",
        streetAddress: "40 A, Ali Town, Raiwind Road",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.4621079,
        longitude: 74.2458394,
      },
    },
  ],
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "Country", name: "Pakistan" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  founder: {
    "@type": "Person",
    name: "Major Shaukat Ali (R)",
    jobTitle: "Chief Executive Officer",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+923334054012",
    contactType: "customer service",
    areaServed: "PK",
    availableLanguage: ["English", "Urdu"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Security Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.body },
    })),
  },
};

export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.body,
      serviceType: s.title,
      areaServed: { "@type": "City", name: "Lahore" },
      provider: { "@id": `${siteUrl}/#organization` },
    },
  })),
};
