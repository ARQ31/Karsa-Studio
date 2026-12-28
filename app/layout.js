import { Lato, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

const raleway = localFont({
  src: "./fonts/raleway-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-raleway",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["italic", "normal"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "Minerva — Karsa Studio Brand & Creative Ops Agent",
  description:
    "AI Brand Governance & Creative Ops Agent for Karsa Studio. Brand guidelines, HEX color palette, logo rules, multimodal design review, and content approval workflows.",
  keywords: [
    "Karsa Studio",
    "Brand Governance",
    "Creative Ops",
    "Brand Guidelines",
    "AI Agent",
    "Minerva",
    "Tech League 2026",
  ],
  authors: [{ name: "Karsa Studio Creative Ops Team" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${raleway.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('minerva_karsa_theme')||'light';document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
