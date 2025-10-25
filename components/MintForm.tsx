'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { PhotoIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function MintForm() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    royalty: '10',
    price: '',
  });
  const [imagePreview, setImagePreview] = useState<string>('');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // This is a placeholder - in production, you would:
    // 1. Upload image to IPFS/Arweave
    // 2. Create metadata JSON
    // 3. Upload metadata to IPFS/Arweave
    // 4. Call the NFT contract mint function with metadata URI
    console.log('Minting NFT with data:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-700 rounded-lg p-8">
      <div className="mb-6">
        <label className="block text-gray-400 text-sm font-medium mb-3">Upload Image</label>
        <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
          {imagePreview ? (
            <div className="relative w-full h-64">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          ) : (
            <div>
              <PhotoIcon className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">Click to upload or drag and drop</p>
              <p className="text-gray-500 text-sm">PNG, JPG, GIF up to 10MB</p>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className="inline-block mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
          >
            Choose File
          </label>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-gray-400 text-sm font-medium mb-3">NFT Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
          placeholder="Enter NFT name"
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-400 text-sm font-medium mb-3">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 h-32 resize-none"
          placeholder="Describe your NFT"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-gray-400 text-sm font-medium mb-3">Royalty (%)</label>
          <input
            type="number"
            value={formData.royalty}
            onChange={(e) => setFormData({ ...formData, royalty: e.target.value })}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            min="0"
            max="50"
            required
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm font-medium mb-3">Price (ETH)</label>
          <input
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            placeholder="0.00"
            required
          />
        </div>
      </div>

      {isSuccess && (
        <div className="mb-6 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 flex items-center space-x-3">
          <CheckCircleIcon className="w-6 h-6 text-green-500" />
          <div>
            <p className="text-green-500 font-medium">NFT Minted Successfully!</p>
            <a
              href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-sm hover:underline"
            >
              View on Explorer
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || isConfirming}
        className="w-full bg-blue-500 text-white px-6 py-4 rounded-lg hover:bg-blue-600 transition-colors font-medium text-lg disabled:bg-gray-700 disabled:cursor-not-allowed"
      >
        {isPending || isConfirming ? 'Minting...' : 'Mint NFT (Gasless)'}
      </button>

      <p className="text-gray-400 text-sm text-center mt-4">
        No gas fees required - powered by Abstract&apos;s account abstraction
      </p>
    </form>
  );
}
