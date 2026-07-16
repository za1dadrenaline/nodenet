import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Free Quote | NodeNet",
  description:
    "Tell us about your project. We reply within 24 hours — usually much faster over WhatsApp.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}