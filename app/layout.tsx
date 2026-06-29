import "./globals.css";
// import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "./context/CartContext";
import { Playfair_Display, Lato } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
})

export const metadata = {
  title: "Wisdom Chainx",
  description: "Old money clothing brand",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
        <body>
          <ClerkProvider>
            <CartProvider>
              {children}
            </CartProvider>
          </ClerkProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}