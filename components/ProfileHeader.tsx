'use client';

import { UserCircleIcon, PencilIcon } from '@heroicons/react/24/outline';

interface ProfileHeaderProps {
  address: string;
}

export function ProfileHeader({ address }: ProfileHeaderProps) {
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden mb-8">
      <div className="h-48 bg-gradient-to-r from-blue-500 to-green-500"></div>
      <div className="px-8 pb-8">
        <div className="flex items-end justify-between -mt-16 mb-6">
          <div className="flex items-end space-x-6">
            <div className="w-32 h-32 bg-gray-800 border-4 border-gray-900 rounded-lg flex items-center justify-center">
              <UserCircleIcon className="w-20 h-20 text-gray-500" />
            </div>
            <div className="pb-2">
              <h1 className="text-3xl font-bold text-white mb-1">Anonymous User</h1>
              <p className="text-gray-400 font-mono">{formatAddress(address)}</p>
            </div>
          </div>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center space-x-2">
            <PencilIcon className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white mb-1">0</p>
            <p className="text-gray-400 text-sm">NFTs Owned</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white mb-1">0</p>
            <p className="text-gray-400 text-sm">Created</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white mb-1">0</p>
            <p className="text-gray-400 text-sm">Followers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
