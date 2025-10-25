'use client';

import Image from 'next/image';
import { HeartIcon } from '@heroicons/react/24/outline';

interface NFT {
  id: string;
  name: string;
  creator: string;
  price: string;
  imageUrl: string;
}

interface NFTCardProps {
  nft: NFT;
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden hover:border-blue-500 transition-colors cursor-pointer">
      <div className="relative h-64 w-full">
        <Image
          src={nft.imageUrl}
          alt={nft.name}
          fill
          className="object-cover"
        />
        <button className="absolute top-4 right-4 bg-black bg-opacity-50 p-2 rounded-lg hover:bg-opacity-75 transition-all">
          <HeartIcon className="w-5 h-5 text-white" />
        </button>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-1">{nft.name}</h3>
        <p className="text-gray-400 text-sm mb-4">by {nft.creator}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs">Current Price</p>
            <p className="text-white font-bold">{nft.price} ETH</p>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
