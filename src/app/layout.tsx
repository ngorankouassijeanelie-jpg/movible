import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOVIBLE - Location d'équipements avec paiement mensuel via Wave",
  description: "Accédez à des équipements essentiels (frigos, TV, meubles) en payant chaque mois via Wave. Sans engagement. Abidjan, Côte d'Ivoire.",
  keywords: ["MOVIBLE", "leasing", "location", "équipements", "Wave", "Abidjan", "Côte d'Ivoire", "LOA", "paiement mensuel"],
  authors: [{ name: "MOVIBLE" }],
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "MOVIBLE - Location d'équipements avec paiement mensuel via Wave",
    description: "Accédez à des équipements essentiels en payant chaque mois via Wave.",
    url: "https://movible.ci",
    siteName: "MOVIBLE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOVIBLE - Location d'équipements avec paiement mensuel via Wave",
    description: "Accédez à des équipements essentiels en payant chaque mois via Wave.",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
