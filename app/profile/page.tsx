'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProfileHeader } from '@/components/ProfileHeader';
import { UserNFTs } from '@/components/UserNFTs';
import { useAccount } from 'wagmi';
import { ShieldExclamationIcon } from '@heroicons/react/24/outline';

export default function ProfilePage() {
  const { address, isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        {!isConnected ? (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-12 text-center">
            <ShieldExclamationIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400 mb-6">
              Please connect your Abstract wallet to view your profile
            </p>
          </div>
        ) : (
          <>
            <ProfileHeader address={address as string} />
            <UserNFTs address={address as string} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
