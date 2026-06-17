import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Siddharth Travels - Flights, Trains, Buses & Hotels",
    template: "%s | Siddharth Travels",
  },
  description:
    "Book flights, trains, buses, and hotels at the best prices. Find exclusive travel deals and holiday packages with Siddharth Travels.",
  keywords: [
    "flights booking", "train tickets", "bus booking", "hotel booking",
    "travel deals", "Siddharth Travels", "cheap flights India",
  ],
  authors: [{ name: "Siddharth Travels" }],
  creator: "Siddharth Travels",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Siddharth Travels",
    title: "Siddharth Travels - Your Complete Travel Partner",
    description: "Book flights, trains, buses, and hotels at the best prices.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddharth Travels",
    description: "Book flights, trains, buses, and hotels at the best prices.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="font-sans bg-gray-50 text-gray-900 antialiased">
        <Providers>{children}</Providers>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: { borderRadius: "10px", background: "#1e3a5f", color: "#fff" },
            success: { style: { background: "#22c55e" } },
            error: { style: { background: "#ef4444" } },
          }}
        />
      </body>
    </html>
  );
}
