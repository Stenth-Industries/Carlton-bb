import type { Metadata } from "next";
import { Inter, Instrument_Serif, Anton } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carlton Barbers | High-End Grooming",
  description:
    "Clean cuts, friendly service, and easy online booking. Your neighbourhood barber in Carlton, VIC. Walk in or book online via Fresha.",
  openGraph: {
    title: "Carlton Barbers",
    description: "Your local barber in Carlton, VIC. Book online or walk in.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable} ${anton.variable} scroll-smooth`}>
      <body className="text-white antialiased selection:bg-[#C8A96A] selection:text-black">
        {children}
      </body>
    </html>
  );
}
