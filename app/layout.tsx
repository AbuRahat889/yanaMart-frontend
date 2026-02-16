import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import "./globals.css";
import ReduxProvider from "@/redux/provider/ReduxProvider";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "YanaMart - Online Shopping Made Easy",
  description:
    "Shop quality products at unbeatable prices. We deliver from 7:00 to 23:00. Fast, Fresh, and Reliable delivery.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`} cz-shortcut-listen="true">
        <ReduxProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
              <Analytics />
            </WishlistProvider>
          </CartProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
