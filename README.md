# NexuSphere Marketplace

A curated NFT marketplace built on Abstract Testnet with gasless transactions and AI-powered discovery.

## Features

- **AI-Powered Discovery**: Intelligent NFT recommendations and curated collections
- **Gasless Transactions**: Zero gas fees for minting, buying, and selling NFTs
- **Social Profiles**: Connect with creators and collectors
- **Creator Tools**: Easy-to-use minting interface with customizable royalties
- **Abstract Global Wallet**: Seamless authentication with email, passkeys, and social login

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Smart Contracts**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS
- **State Management**: React Query

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Integration

This dApp uses Abstract Global Wallet for:
- Social login (email, passkeys, Google, Apple, etc.)
- Gasless transactions via account abstraction
- Cross-application smart contract wallet
- Native ZK Stack integration

## Network Details

- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Project Structure

```
├── app/
│   ├── page.tsx          # Homepage
│   ├── explore/          # NFT discovery
│   ├── create/           # NFT minting
│   ├── profile/          # User profile
│   └── providers.tsx     # AGW & React Query setup
├── components/
│   ├── Header.tsx        # Navigation & wallet connection
│   ├── NFTCard.tsx       # NFT display component
│   ├── MintForm.tsx      # NFT creation form
│   └── ...
└── README.md
```

## License

MIT
