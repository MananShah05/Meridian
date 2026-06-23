import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meridian — Financial Intelligence Interface",
  description:
    "Meridian is a premium financial cockpit. Understand money, markets, risk, and personal financial progress through a refined onboarding flow, elegant dashboards, and cinematic market narratives.",
  keywords: [
    "Meridian",
    "premium finance",
    "financial intelligence",
    "quant terminal",
    "wealth dashboard",
    "market analytics",
  ],
  authors: [{ name: "Meridian" }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Meridian — Financial Intelligence Interface",
    description:
      "A premium financial cockpit. Calm, editorial, precise, and cinematic.",
    siteName: "Meridian",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meridian — Financial Intelligence Interface",
    description:
      "A premium financial cockpit. Calm, editorial, precise, and cinematic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
