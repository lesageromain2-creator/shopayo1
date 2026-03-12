import type { Metadata } from "next";
import { Manrope, Inter, Figtree, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fontHeader = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-header",
});
const fontBody = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});
const fontLabel = Figtree({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-label",
});
const fontMono = Roboto_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Le Shopayado — Chimères | Galerie & atelier d'art, Lyon Croix-Rousse",
  description: "Galerie et atelier Le Shopayado — Chimères à Lyon. Estampes artisanales, sérigraphies, dessins. Taxidermiste de chimères. 63 montée de la Grande Côte.",
  keywords: ["galerie art Lyon", "Le Shopayado", "Chimères", "estampes", "sérigraphie", "Croix-Rousse", "Cécile M."],
  openGraph: { images: ["/images/hero.png"] },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fontHeader.variable} ${fontBody.variable} ${fontLabel.variable} ${fontMono.variable}`}>
      <body className="antialiased bg-background text-primary">
        <Navbar />
        <main className="min-h-screen pt-[72px] md:pt-[88px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
