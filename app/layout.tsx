import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Footer } from "@/components/marketing/Footer";
import { Nav } from "@/components/marketing/Nav";
import { JsonLd } from "@/components/seo/JsonLd";
import { phoneClickInit } from "@/lib/analytics";
import { business } from "@/lib/content/business";
import { gtmId, siteDescription, siteTitle } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"], // variable: wght 100–900, wdth 62–125
  variable: "--font-archivo",
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    template: `%s | ${business.name}`,
    default: siteTitle,
  },
  description: siteDescription,
  openGraph: { type: "website", locale: "en_CA", siteName: business.name },
  twitter: { card: "summary_large_image" },
};

// --color-surface (dark), the default theme for every visitor.
export const viewport: Viewport = { themeColor: "#0c0c0d" };

/**
 * Google Tag Manager, exactly as Google's "Install manually" snippet: the async
 * loader plus the dataLayer/gtag bootstrap, first thing in <head> on every page.
 */
const gtmInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`;

/**
 * Runs before paint: stamps html.js (the gate for the <Reveal> hidden state,
 * MASTER §7.2) and applies a stored light choice so there is no flash. The site
 * is red and black by default; the visitor's system preference is not consulted.
 */
const themeInit = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('akaal-theme');if(t==='light'){d.classList.add('light')}}catch(e){}})();`;

// Forces the strike's final state if framer's inline styles are ever present without JS (MASTER §7.3).
const noScriptCss =
  ".strike__line{transform:scaleX(1)!important}.waived{opacity:1!important;transform:none!important}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} />
        <script dangerouslySetInnerHTML={{ __html: gtmInit }} />
        <script dangerouslySetInnerHTML={{ __html: phoneClickInit }} />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <noscript>
          <style>{noScriptCss}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link btn btn--primary">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <JsonLd />
      </body>
    </html>
  );
}
