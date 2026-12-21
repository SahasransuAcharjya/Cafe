import type { Metadata, Viewport } from "next";
import {
  Castoro,
  Jost,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiquidGlassBackground } from "@/components/LiquidGlassBackground";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const castoro = Castoro({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-castoro",
  display: "block",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "block",
});

export const metadata: Metadata = {
  title: "Mera Mehfil Cafe | Pure-Veg Evening Cafe in Basanti Nagar, Rourkela",
  description:
    "Your evening corner in Basanti Colony. 100% pure-vegetarian plates, burgers, thick cold coffee, shakes, and desserts opposite UCO Bank, CL-1, Basanti Nagar, Rourkela.",
  keywords: [
    "Mera Mehfil Cafe",
    "Basanti Nagar cafe",
    "Basanti Colony Rourkela",
    "pure veg cafe Rourkela",
    "UCO Bank CL-1",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#110E09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${castoro.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-transparent text-[var(--foreground)] font-sans antialiased overflow-x-clip">
        <LiquidGlassBackground />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
