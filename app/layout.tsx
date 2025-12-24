import type { Metadata } from "next";
import { Inter, Teko } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// 1. Google Fonts
const teko = Teko({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-teko",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// 2. Your Local Font (Los Banditos)
const banditos = localFont({
  src: "./fonts/ifc_los_banditos.ttf",
  variable: "--font-banditos",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Union: Old-School Muay Thai & Boxing | Playa del Carmen",
  description: "Train Old-School Muay Thai & Boxing with Coach Big Mike in Playa del Carmen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${teko.variable} ${inter.variable} ${banditos.variable} font-sans bg-neutral-950 text-neutral-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
