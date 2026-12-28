
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.master-detailing.fr"),

  title: {
    default: "Master Detailing | Préparation Esthétique Automobile à Montélimar",
    template: "%s | Master Detailing"
  },

  description:
    "Master Detailing à Montélimar : nettoyage intérieur et extérieur, polissage, protection céramique et rénovation d'optiques. L'exigence du détail pour un véhicule comme neuf.",

  applicationName: "Master Detailing",

  openGraph: {
    title: "Master Detailing – L'exigence du détail",
    description:
      "Découvrez nos prestations de préparation esthétique automobile à Montélimar et dans la Drôme.",
    url: "https://www.master-detailing.fr",
    siteName: "Master Detailing",
    locale: "fr_FR",
    type: "website"
  },

  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080B10"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
