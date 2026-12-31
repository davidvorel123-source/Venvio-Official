import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const description =
  "Profesionální webové stránky pro živnostníky a menší firmy. Pevná cena od 9 900 Kč, spuštění už do 7 dnů od dodání podkladů.";

export const metadata: Metadata = {
  metadataBase: new URL("https://venvio.dev"),
  title: { default: "Tvorba webových stránek do 7 dnů | Venvio", template: "%s | Venvio" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Venvio",
    locale: "cs_CZ",
    title: "Tvorba webových stránek do 7 dnů | Venvio",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#080d16" }],
};

// Runs before the first paint, so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs" data-theme="dark" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Chat />
      </body>
    </html>
  );
}
