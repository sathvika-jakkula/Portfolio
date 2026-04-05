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
  title: "Sathvika Jakkula | Software Engineer & AI Agent Builder",
  description:
    "Portfolio of Sathvika Jakkula — Full Stack Developer, AI Agent Builder, and Data Engineer. Building intelligent systems, dashboards, and AI-powered automation.",
  keywords: [
    "Sathvika Jakkula",
    "Full Stack Developer",
    "AI Agent Builder",
    "Software Engineer",
    "React",
    "Next.js",
    "NestJS",
    "AI",
    "Dashboard",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
