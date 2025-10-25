'use client';

import Image from 'next/image';

interface Collection {
  id: string;
  name: string;
  creator: string;
  itemCount: number;
  imageUrl: string;
}

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden hover:border-blue-500 transition-colors cursor-pointer">
      <div className="relative h-64 w-full">
        <Image
          src={collection.imageUrl}
          alt={collection.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{collection.name}</h3>
        <p className="text-gray-400 text-sm mb-4">by {collection.creator}</p>
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">{collection.itemCount} items</span>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
            View Collection
          </button>
        </div>
      </div>
    </div>
  );
}
