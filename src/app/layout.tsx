import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bee Organic | Hand-Poured Candles",
    template: "%s | Bee Organic",
  },
  description:
    "Hand-poured, small-batch organic candles made with love. Shop Bee Organic for clean, beautifully scented candles for your home.",
  openGraph: {
    type: "website",
    siteName: "Bee Organic",
    title: "Bee Organic | Hand-Poured Candles",
    description:
      "Hand-poured, small-batch organic candles made with love. Shop Bee Organic for clean, beautifully scented candles for your home.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <CartDrawer />
          <footer className="bg-sand border-t border-linen py-10 mt-16">
            <div className="max-w-6xl mx-auto px-4 text-center text-charcoal text-sm">
              <p className="font-heading text-lg text-black mb-1">Bee Organic</p>
              <p>Hand-poured candles made with love.</p>
              <p className="mt-4 text-xs text-linen-foreground opacity-60">
                © 2025 Bee Organic. All rights reserved.
              </p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
