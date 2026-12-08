import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tinashe Leon | Technology & Business Intelligence",
    template: "%s | Tinashe Leon",
  },
  description:
    "Professional portfolio showcasing Power BI, business intelligence, C#, .NET, SQL Server and software development projects.",
  applicationName: "Tinashe Leon Portfolio",
  keywords: [
    "Power BI",
    "Business Intelligence",
    "Data Analytics",
    "C#",
    ".NET",
    "SQL Server",
    "Software Development",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}