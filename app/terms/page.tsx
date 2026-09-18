import type { Metadata } from "next";
import { LegalDoc } from "@/components/marketing/LegalDoc";
import { terms } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalDoc doc={terms} />;
}
