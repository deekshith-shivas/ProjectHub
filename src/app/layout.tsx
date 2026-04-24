import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./premium.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProjectHub — AI-Powered Academic Project Management",
  description:
    "Build, manage, and showcase academic projects — all in one place. ProjectHub simplifies collaboration between students and faculty using smart workflows and AI-powered insights.",
  keywords: [
    "ProjectHub",
    "academic project management",
    "AI",
    "collaboration",
    "students",
    "faculty",
    "university",
  ],
  authors: [{ name: "ProjectHub Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ProjectHub — AI-Powered Academic Project Management",
    description:
      "Build, manage, and showcase academic projects — all in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased premium`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
