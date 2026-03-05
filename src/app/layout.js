import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * 📝 INTERVIEW NOTE — Metadata API:
 * Next.js App Router uses the `metadata` export for SEO.
 * This replaces <Head> from the Pages Router.
 * It automatically handles <title>, <meta>, Open Graph tags, etc.
 */
export const metadata = {
  title: "LUXEstore — Headless Shopify Storefront",
  description:
    "A premium headless e-commerce storefront built with Next.js, Shopify Storefront API, GraphQL, and Tailwind CSS. Featuring SSR, product search, and Shopify checkout.",
  keywords: [
    "Shopify",
    "Next.js",
    "Headless Commerce",
    "GraphQL",
    "E-commerce",
    "Storefront API",
  ],
  openGraph: {
    title: "LUXEstore — Headless Shopify Storefront",
    description:
      "Premium headless e-commerce powered by Next.js and Shopify Storefront API",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
