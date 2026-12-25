import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Qistos قسط — A calmer, Shariah-compliant way to settle receivables",
  description:
    "AI-powered early-warning, bilingual Arabic/English WhatsApp restructuring, and human-in-the-loop Shariah recovery platform built for QSTP Accelerate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoArabic.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#fafbf9] text-[#0c1a16] font-sans selection:bg-emerald-500/20 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
