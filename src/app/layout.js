import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsappButton from "@/components/whatsappButton";
import JsonLd from "@/components/jsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl, siteName, defaultSeo, pageMetadata, organizationJsonLd } from "@/content/seo";


const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const base = pageMetadata({ ...defaultSeo, path: "/" });

export const metadata = {
  ...base,
  metadataBase: new URL(siteUrl),
  title: { default: defaultSeo.title, template: "%s | Buzzard Security" },
  applicationName: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  keywords: [
    "security company in Lahore",
    "security guard services Lahore",
    "armed security guards Lahore",
    "private security company Pakistan",
    "security guards for hire Lahore",
    "best security company in Lahore",
    "VIP protection services Pakistan",
    "bodyguard services Lahore",
    "executive protection Lahore",
    "residential security services Lahore",
    "bank security guards Pakistan",
    "cash-in-transit security Pakistan",
    "corporate security services Lahore",
    "event security services Lahore",
    "construction site security Lahore",
    "mall security guards Lahore",
    "24/7 security monitoring Lahore",
    "office building security guards Lahore",
    "licensed security company Pakistan",
    "ex-military security guards Pakistan",
    "security services quotation Pakistan",
    "security guard rates in Lahore",
  ],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} scroll-smooth`}>
      <body className="overflow-x-hidden">
        <JsonLd data={organizationJsonLd} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsappButton />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
