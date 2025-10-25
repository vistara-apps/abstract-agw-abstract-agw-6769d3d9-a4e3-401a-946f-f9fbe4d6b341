'use client';

import { CollectionCard } from './CollectionCard';

const FEATURED_COLLECTIONS = [
  {
    id: '1',
    name: 'Abstract Dreamscapes',
    creator: '0x1234...5678',
    itemCount: 150,
    imageUrl: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Digital Portraits',
    creator: '0x8765...4321',
    itemCount: 89,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Cyber Punk City',
    creator: '0xabcd...efgh',
    itemCount: 200,
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop',
  },
];

export function FeaturedCollections() {
  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Collections</h2>
            <p className="text-gray-400">Curated by our community and AI</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_COLLECTIONS.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
}
