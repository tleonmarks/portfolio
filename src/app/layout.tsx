
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Professional Portfolio | Technology & Business Intelligence",
    template: "%s | Professional Portfolio",
  },
  description:
    "Professional portfolio showcasing Power BI, business intelligence, C#, .NET, SQL Server and software development projects.",
  applicationName: "Professional Portfolio",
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
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
