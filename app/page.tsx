'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FeaturedCollections } from '@/components/FeaturedCollections';
import { TrendingNFTs } from '@/components/TrendingNFTs';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <FeaturedCollections />
        <TrendingNFTs />
      </main>
      <Footer />
    </div>
  );
}
