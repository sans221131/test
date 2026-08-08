import type { Metadata } from "next";
import { Bodoni_Moda, DM_Mono, Bowlby_One_SC } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const bowlby = Bowlby_One_SC({
  variable: "--font-bowlby",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Graza | Extra Virgin Olive Oil",
  description: "Extra Virgin Olive Oil makes everything better.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${dmMono.variable} ${bowlby.variable}`}>
      <body>{children}</body>
    </html>
  );
}
