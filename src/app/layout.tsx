import "./globals.css";
import { Inter } from "next/font/google";
import { CartProvider } from "./contexts/cart";
import { Header } from "./shared/components/Header";

export const inter = Inter({
  variable: '--font-inter',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased leading-none`}
      >
        <CartProvider>
            <Header />
            <div className="px-24">
              {children}
            </div>
        </CartProvider>
      </body>
    </html>
  );
}
