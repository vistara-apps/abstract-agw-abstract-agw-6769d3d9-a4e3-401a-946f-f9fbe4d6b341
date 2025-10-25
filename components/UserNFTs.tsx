'use client';

import { useState } from 'react';
import { NFTCard } from './NFTCard';

interface UserNFTsProps {
  address: string;
}

export function UserNFTs({ address }: UserNFTsProps) {
  const [activeTab, setActiveTab] = useState<'owned' | 'created'>('owned');

  return (
    <div>
      <div className="flex items-center space-x-4 mb-8 border-b border-gray-700">
        <button
          onClick={() => setActiveTab('owned')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'owned'
              ? 'text-blue-500 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Owned NFTs
        </button>
        <button
          onClick={() => setActiveTab('created')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'created'
              ? 'text-blue-500 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Created NFTs
        </button>
      </div>

      <div className="text-center py-16">
        <p className="text-gray-400 text-lg">No NFTs found</p>
        <p className="text-gray-500 text-sm mt-2">
          {activeTab === 'owned'
            ? 'Start collecting NFTs from the marketplace'
            : 'Create your first NFT to get started'}
        </p>
      </div>
    </div>
  );
}
