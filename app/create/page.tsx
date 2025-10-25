'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MintForm } from '@/components/MintForm';
import { useAccount } from 'wagmi';
import { ShieldExclamationIcon } from '@heroicons/react/24/outline';

export default function CreatePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Create NFT</h1>
          <p className="text-gray-400">Mint your digital art with zero gas fees on Abstract</p>
        </div>
        
        {!isConnected ? (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-12 text-center">
            <ShieldExclamationIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400 mb-6">
              Please connect your Abstract wallet to start creating NFTs
            </p>
          </div>
        ) : (
          <MintForm />
        )}
      </main>
      <Footer />
    </div>
  );
}
