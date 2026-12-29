
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.master-detailing.fr"),

  title: {
    default:
      "Master Detailing | Nettoyage Auto et Detailing à Montélimar",
    template: "%s | Master Detailing",
  },

  description:
    "Master Detailing à Montélimar : nettoyage intérieur et extérieur, polissage carrosserie, protection céramique, rénovation de phares et préparation esthétique automobile. Atelier situé au 9 avenue de la Feuillade. Intervention dans un rayon de 50 km.",

  applicationName: "Master Detailing",

  authors: [
    {
      name: "Master Detailing",
      url: "https://www.master-detailing.fr",
    },
  ],

  creator: "Master Detailing",
  publisher: "Master Detailing",

  keywords: [
    "Master Detailing",
    "detailing Montélimar",
    "nettoyage voiture Montélimar",
    "nettoyage automobile Drôme",
    "préparation esthétique automobile",
    "nettoyage intérieur voiture",
    "nettoyage extérieur voiture",
    "polissage carrosserie",
    "protection céramique automobile",
    "rénovation optiques",
    "rénovation phares",
    "detailing Drôme",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Master Detailing | L'exigence du détail",
    description:
      "Nettoyage, rénovation et protection automobile à Montélimar. Découvrez les prestations Master Detailing et réservez votre rendez-vous en ligne.",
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

  formatDetection: {
    telephone: true,
    email: false,
    address: false,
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
      <body>{children}</body>
    </html>
  );
}
