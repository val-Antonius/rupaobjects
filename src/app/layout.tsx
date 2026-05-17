import type { Metadata } from "next";
import { Bebas_Neue, EB_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import CursorRing from "@/components/cursor/CursorRing";

const fontDisplay = Bebas_Neue({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const fontEditorial = EB_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const fontBody = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Rupa Objects",
  description: "Benda yang bercerita. Koleksi karya seni pengrajin lokal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fontDisplay.variable} ${fontEditorial.variable} ${fontBody.variable}`}>
      <body>
        <LenisProvider>
          <CursorRing />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
