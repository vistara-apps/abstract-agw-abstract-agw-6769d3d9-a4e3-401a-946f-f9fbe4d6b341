'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FilterSystem } from '@/components/FilterSystem';
import { NFTGrid } from '@/components/NFTGrid';
import { useState } from 'react';

export default function ExplorePage() {
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    sortBy: 'recent',
  });

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Explore NFTs</h1>
          <p className="text-gray-400">Discover curated collections and trending digital art</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <FilterSystem filters={filters} onFilterChange={setFilters} />
          </aside>
          <div className="lg:col-span-3">
            <NFTGrid filters={filters} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
