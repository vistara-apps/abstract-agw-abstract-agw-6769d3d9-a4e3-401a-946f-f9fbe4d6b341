import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NexuSphere Marketplace - Curated NFT Discovery on Abstract",
  description: "Discover, create, and trade NFTs with AI-powered curation, gasless transactions, and vibrant community on Abstract Testnet.",
  keywords: ["NFT", "marketplace", "Abstract", "blockchain", "digital art", "crypto"],
  openGraph: {
    title: "NexuSphere Marketplace",
    description: "Curated NFT discovery, empowered creators, and vibrant community on Abstract Testnet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
