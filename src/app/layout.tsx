import type { Metadata } from "next";
import { Cormorant_Garamond, Lato, Source_Code_Pro } from "next/font/google";
import { MATERIAL_SYMBOLS_URL } from "@/components/icon";
import { COUPLE_NAMES, WEDDING } from "@/lib/wedding-data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: `Pernikahan ${COUPLE_NAMES} — ${WEDDING.dateShort}`,
  description: `Undangan pernikahan ${COUPLE_NAMES}, ${WEDDING.dateDisplay}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${lato.variable} ${sourceCodePro.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="stylesheet" href={MATERIAL_SYMBOLS_URL} />
      </head>
      <body className="bg-surface font-body text-on-surface antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
