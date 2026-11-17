import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Faq } from "@/components/marketing/Faq";
import { Hero } from "@/components/marketing/Hero";
import { Process } from "@/components/marketing/Process";
import { Reviews } from "@/components/marketing/Reviews";
import { SaturdayBand } from "@/components/marketing/SaturdayBand";
import { Services } from "@/components/marketing/Services";
import { Visit } from "@/components/marketing/Visit";
import { WhyUs } from "@/components/marketing/WhyUs";
import { JsonLd, faqJsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/lib/content/home";
import { siteDescription, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  description: siteDescription,
  alternates: { canonical: "/" },
};

/** Section order follows the Saskatoon shop pattern (docs/research/saskatoon-competitors.md). */
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />
      <WhyUs />
      <Services />
      <Process />
      <SaturdayBand />
      <Reviews />
      <Visit />
      <Faq items={homeFaqs} />
      <CtaBand />
    </>
  );
}
