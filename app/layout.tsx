import type { Metadata } from "next";
import "./globals.css";

import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { organizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

<JsonLd data={organizationSchema()} />


export const metadata: Metadata = {
  title: "NodeNet — Websites That Bring Leads",
  description:
    "We build fast, custom websites for small businesses across India. Custom design, WhatsApp lead capture, loads in under 2 seconds. Starting at ₹9,999.",
  keywords: [
    "website design India",
    "web development agency",
    "small business website",
    "landing page design",
  ],
  openGraph: {
    title: "NodeNet — Websites That Bring Leads",
    description: "Custom-built, conversion-focused websites for small businesses across India.",
    url: "https://nodenet.in",
    siteName: "NodeNet",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NodeNet — Websites That Bring Leads",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-background text-text-primary">
        {children}
      </body>
    </html>
  );
}