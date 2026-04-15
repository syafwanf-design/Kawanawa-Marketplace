import React from "react";
import type { Metadata } from "next";
import { Inter, Libre_Baskerville, Poppins } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", 
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const baskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "KAWANAWA | Men's Luxury Marketplace",
  description: "Tune your performance through our collections. The ultimate destination for the modern man.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${inter.variable} ${poppins.variable} ${baskerville.variable} font-sans`}>
          <Navigation />
          <main className="min-h-screen pt-16 flex flex-col">
            {children}
          </main>
      </body>
    </html>
  );
}
