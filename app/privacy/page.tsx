import type { Metadata } from "next";
import { LegalDoc } from "@/components/marketing/LegalDoc";
import { privacy } from "@/lib/content/legal";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <LegalDoc doc={privacy} />;
}
