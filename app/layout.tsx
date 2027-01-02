import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STORE_INFO } from "@/data/store";
import { asset } from "@/lib/utils";
import { CartProvider } from "@/context/CartContext";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE_INFO.name} (${STORE_INFO.handle}) — ₹600 Kurtis & 3 for ₹1,000 Combo`,
  description:
    "Shop Chikankari Kurti Dress Sets at ₹600 or Pick Any 3 for ₹1,000! Prepaid UPI Orders Only (No COD). Fast order via WhatsApp.",
  openGraph: {
    title: `${STORE_INFO.name} — 3 Dress Sets for ₹1,000`,
    description:
      "Single Dress Set ₹600 (40% OFF) | Pick Any 3 for ₹1,000 (Save ₹800) | Prepaid UPI Orders Only.",
    images: [asset("/images/kurtis/crimson-sequin-set-1.jpg")],
  },
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#9f2089",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
