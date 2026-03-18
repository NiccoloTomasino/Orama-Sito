import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORAMA Infissi | L'eccellenza negli infissi",
  description:
    "ORAMA Infissi - Soluzioni premium per infissi in legno, PVC e alluminio. Qualità, design e innovazione per la tua casa.",
  keywords: [
    "infissi",
    "serramenti",
    "finestre",
    "porte",
    "legno",
    "PVC",
    "alluminio",
    "ORAMA",
  ],
  authors: [{ name: "ORAMA Infissi" }],
  openGraph: {
    title: "ORAMA Infissi | L'eccellenza negli infissi",
    description:
      "Soluzioni premium per infissi in legno, PVC e alluminio. Qualità, design e innovazione.",
    type: "website",
    locale: "it_IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={montserrat.variable}>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
