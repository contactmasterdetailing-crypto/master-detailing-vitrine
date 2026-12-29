
import type { Metadata, Viewport } from "next";
import "./globals.css";

const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Master Detailing",
  description:
    "Préparation esthétique automobile, nettoyage intérieur et extérieur, polissage, protection céramique et rénovation d'optiques.",
  url: "https://www.master-detailing.fr",
  image: "https://www.master-detailing.fr/images/logo-master-detailing.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9 avenue de la Feuillade",
    postalCode: "26200",
    addressLocality: "Montélimar",
    addressCountry: "FR",
  },
  areaServed: {
    "@type": "City",
    name: "Montélimar et environs",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.master-detailing.fr"),

  title: {
    default:
      "Master Detailing | Nettoyage Auto et Detailing à Montélimar",
    template: "%s | Master Detailing",
  },

  description:
    "Master Detailing à Montélimar : nettoyage intérieur et extérieur, polissage carrosserie, protection céramique et rénovation de phares. Atelier au 9 avenue de la Feuillade. Intervention dans un rayon de 50 km.",

  applicationName: "Master Detailing",
  authors: [{ name: "Master Detailing" }],
  creator: "Master Detailing",
  publisher: "Master Detailing",

  keywords: [
    "Master Detailing",
    "detailing Montélimar",
    "nettoyage voiture Montélimar",
    "nettoyage automobile Drôme",
    "préparation esthétique automobile",
    "polissage carrosserie",
    "protection céramique automobile",
    "rénovation phares",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Master Detailing | L'exigence du détail",
    description:
      "Nettoyage, rénovation et protection automobile à Montélimar. Découvrez nos prestations et réservez votre rendez-vous.",
    url: "https://www.master-detailing.fr",
    siteName: "Master Detailing",
    locale: "fr_FR",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080B10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessData),
          }}
        />
      </body>
    </html>
  );
}
