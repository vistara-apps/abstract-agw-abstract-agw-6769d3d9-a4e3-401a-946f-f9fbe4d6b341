'use client';

import { NFTCard } from './NFTCard';

interface Filters {
  category: string;
  priceRange: string;
  sortBy: string;
}

interface NFTGridProps {
  filters: Filters;
}

const SAMPLE_NFTS = [
  {
    id: '1',
    name: 'Cosmic Voyage #42',
    creator: '0x1234...5678',
    price: '0.5',
    imageUrl: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Neon Dreams',
    creator: '0x8765...4321',
    price: '1.2',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Digital Sunset',
    creator: '0xabcd...efgh',
    price: '0.8',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Abstract Mind',
    creator: '0x9999...1111',
    price: '2.0',
    imageUrl: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Pixel Paradise',
    creator: '0x2222...3333',
    price: '1.5',
    imageUrl: 'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop',
  },
  {
    id: '6',
    name: 'Ethereal Waves',
    creator: '0x4444...5555',
    price: '0.9',
    imageUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop',
  },
];

export function NFTGrid({ filters }: NFTGridProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-400">
          Showing {SAMPLE_NFTS.length} NFTs
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SAMPLE_NFTS.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}
