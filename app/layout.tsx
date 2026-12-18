
import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/animations/SmoothScroll";
import Loader from "./components/animations/Loader";
import RouteTransition from "./components/animations/RouteTransition";
import Footer from "./components/Footer";
import { Instrument_Serif, Inter } from "next/font/google";
import { SiteStructuredData } from "./components/StructuredData";
import HtmlLanguage from "./components/HtmlLanguage";
import CookieConsent from "./components/privacy/CookieConsent";

const instrument = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const title =
  "ONERABBIT | Fotografía editorial, moda y publicidad";

const description =
  "Estudio independiente de fotografía editorial, moda, retrato, producto y motorsport para marcas, agencias y proyectos creativos.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.onerabbit.studio"),

  title: {
    default: title,
    template: "%s | ONERABBIT",
  },

  description,

  alternates: {
    canonical: "/",
    languages: {
      "es": "/",
      "en": "/en",
      "x-default": "/",
    },
  },

  openGraph: {
    title,
    description,
    url: "/",
    siteName: "ONERABBIT",
    locale: "es_ES",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/opengraph-image.jpg",
        alt: "ONERABBIT Estudio de Fotografía",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={`${instrument.variable} ${inter.variable}`}>

        <HtmlLanguage />

        <SiteStructuredData />

        <Loader />

        <SmoothScroll>
          <RouteTransition>
            {children}
          </RouteTransition>

          <Footer />
        </SmoothScroll>

        <CookieConsent />

      </body>
    </html>
  );
}
