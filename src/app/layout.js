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
  title: "Buzzard Security (Pvt) Ltd — Elite Protection Services",
  description:
    "Discreet, world-class protection for banks, private residences, commercial properties, and VIP individuals. Trusted, fully licensed, and available around the clock.",
    icons:{
      icon:'/images/logo.png'
    }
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
