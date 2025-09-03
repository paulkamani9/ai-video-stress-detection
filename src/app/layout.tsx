import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Stress Detection - Real-time Facial Expression Analysis",
  description:
    "Monitor your stress levels using AI-powered facial expression analysis. Private, secure, and processed entirely in your browser.",
  keywords: [
    "stress detection",
    "AI",
    "facial recognition",
    "mental health",
    "privacy",
  ],
  authors: [{ name: "Paul Kamani" }],
  openGraph: {
    title: "AI Stress Detection",
    description:
      "Real-time stress monitoring through facial expression analysis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
