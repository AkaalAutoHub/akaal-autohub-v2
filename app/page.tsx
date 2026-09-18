import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FleetBand } from "@/components/marketing/FleetBand";
import { Hero } from "@/components/marketing/Hero";
import { HowWeQuote } from "@/components/marketing/HowWeQuote";
import { Process } from "@/components/marketing/Process";
import { Reviews } from "@/components/marketing/Reviews";
import { Services } from "@/components/marketing/Services";
import { Visit } from "@/components/marketing/Visit";
import { siteDescription, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  description: siteDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowWeQuote />
      <Services />
      <Process />
      <FleetBand />
      <Reviews />
      <Visit />
      <CtaBand />
    </>
  );
}
