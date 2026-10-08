import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "remixicon/fonts/remixicon.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"


const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata = {
  title: "Security Company in Lahore | Armed Guards & VIP Protection | Buzzard Security",
  description:
    "Licensed security company in Lahore offering armed guards, VIP protection, and bank, residential, and corporate security. Trained ex-military teams, 24/7 monitoring. Get a free quote in 24 hours.",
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
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${hanken.variable} scroll-smooth`}>
      <body className="overflow-x-hidden bg-ink font-sans font-light text-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <SpeedInsights/>
        <Analytics/>
      </body>
    </html>
  );
}
