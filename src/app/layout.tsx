import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Nunito({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const handFont = Caveat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "For Bhavishya, On December 7",
  description: "A little universe, made entirely for you.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "For Bhavishya, On December 7",
    description: "A little universe, made entirely for you.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1330",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${handFont.variable}`}>
      <body className="bg-midnight-950 font-sans text-cream antialiased">{children}</body>
    </html>
  );
}
