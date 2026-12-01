import { phone, email } from "./contacts";

export const footerBrand = {
  name: "Buzzard Security",
  suffix: "(Pvt) Ltd",
  tagline:
    "Elite protection for those who demand reliability above all else. Serving banks, residences, commercial properties and VIP clients.",
};

export const footerColumns = [
  {
    heading: "Services",
    links: [
      { label: "Armed Guards", href: "/services" },
      { label: "VIP Protection", href: "/services" },
      { label: "Residential", href: "/services" },
      { label: "Buildings", href: "/services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Team", href: "/team" },
      { label: "Contact", href: "/contact" },
      { label: "Get a Quote", href: "/quotation" },
    ],
  },
  {
    heading: "Reach us",
    links: [
      { label: phone.display, href: phone.tel },
      { label: email, href: `mailto:${email}` },
      { label: "99-A Judicial Phase-II, Raiwind Road, Lahore", href: "/contact" },
    ],
  },
];

export const footerCopyright = "Buzzard Security (Pvt) Ltd. All rights reserved.";

export const footerNote = "Licensed & insured · Lahore, Pakistan";
