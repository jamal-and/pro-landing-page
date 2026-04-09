import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Protein Tracker Pro — The Smartest Way to Hit Your Protein Goals",
  description:
    "Track your daily protein intake with AI-powered food recognition, smart meal reminders, and delicious high-protein recipes. Available on iOS and Android.",
  keywords: [
    "protein tracker",
    "protein tracking app",
    "AI food scanner",
    "nutrition tracking",
    "fitness app",
    "meal tracker",
    "high protein recipes",
    "daily protein goals",
  ],
  authors: [{ name: "Protein Tracker Pro" }],
  openGraph: {
    title: "Protein Tracker Pro — The Smartest Way to Hit Your Protein Goals",
    description:
      "Track your daily protein intake with AI-powered food recognition, smart meal reminders, and delicious high-protein recipes.",
    type: "website",
    locale: "en_US",
    siteName: "Protein Tracker Pro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Protein Tracker Pro",
    description:
      "The smartest way to hit your daily protein goals — powered by AI, designed for real life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} antialiased`}>
      <body className="min-h-screen bg-dark-bg text-text-primary">
        {children}
      </body>
    </html>
  );
}
