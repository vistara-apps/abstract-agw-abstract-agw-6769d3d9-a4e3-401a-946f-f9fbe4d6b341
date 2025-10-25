'use client';

import Link from 'next/link';
import { SparklesIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Discover Curated NFTs on
            <span className="text-blue-500"> Abstract</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            AI-powered discovery, gasless minting, and vibrant community. 
            Create, collect, and trade digital art with zero barriers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/explore"
              className="bg-blue-500 text-white px-8 py-4 rounded-lg hover:bg-blue-600 transition-colors font-medium text-lg"
            >
              Explore NFTs
            </Link>
            <Link
              href="/create"
              className="bg-gray-800 text-white px-8 py-4 rounded-lg hover:bg-gray-700 transition-colors font-medium text-lg border border-gray-700"
            >
              Create NFT
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <SparklesIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI-Powered Discovery</h3>
            <p className="text-gray-400">
              Find NFTs you&apos;ll love with intelligent recommendations and curated collections
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <RocketLaunchIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Gasless Transactions</h3>
            <p className="text-gray-400">
              Mint, buy, and sell NFTs with zero gas fees using Abstract&apos;s account abstraction
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UserGroupIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Vibrant Community</h3>
            <p className="text-gray-400">
              Connect with creators and collectors through social profiles and community features
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
