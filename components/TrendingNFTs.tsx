'use client';

import { NFTCard } from './NFTCard';

const TRENDING_NFTS = [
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
];

export function TrendingNFTs() {
  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Trending NFTs</h2>
            <p className="text-gray-400">Popular digital art this week</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRENDING_NFTS.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </section>
  );
}
