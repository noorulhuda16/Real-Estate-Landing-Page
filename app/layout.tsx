import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  style: ['italic', 'normal']
});

export const metadata: Metadata = {
  title: "Aura | Bespoke Real Estate",
  description: "Luxury architectural masterpieces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-luxury-cream text-luxury-black`}>
        {children}
      </body>
    </html>
  );
}