import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KolaForge — AI Freelance Toolkit",
  description:
    "AI-powered tools for freelancers: proposal writer, brief analyzer, skill-gap identifier, and earnings forecaster.",
};

const navLinks = [
  { href: "/proposal-writer", label: "Proposal Writer" },
  { href: "/brief-analyzer", label: "Brief Analyzer" },
  { href: "/skill-gap", label: "Skill Gap" },
  { href: "/earnings-forecast", label: "Earnings" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950`}
      >
        <nav className="sticky top-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-lg font-bold text-white tracking-tight"
            >
              Kola<span className="text-violet-400">Forge</span>
            </Link>
            <div className="hidden items-center gap-6 sm:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
