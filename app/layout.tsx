import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://glamera.example"),
  title: {
    default: "GlamEra | Luxury Look. Affordable Forever.",
    template: "%s | GlamEra"
  },
  description:
    "Everyday anti-tarnish, waterproof, 18K gold plated, skin friendly jewellery with free shipping.",
  keywords: [
    "GlamEra",
    "anti tarnish jewellery",
    "18K gold plated jewellery",
    "waterproof jewellery",
    "affordable luxury jewellery"
  ],
  openGraph: {
    title: "GlamEra | Luxury Look. Affordable Forever.",
    description:
      "Premium everyday jewellery designed to stay luminous through real life.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
