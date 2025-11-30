# Whisper Weave

A decentralized, privacy-focused storytelling platform built on Cardano and Midnight.

## Features
- **Anonymous Storytelling**: Collaborate on stories without revealing your identity until the end.
- **Privacy First**: Uses Midnight's Compact contracts for encrypted "whispers".
- **Defense Grade**: "def-" groups feature military-grade encryption and watermarking.
- **Social Layer**: Profiles, likes, and leaderboards (off-chain/hybrid).

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Blockchain**:
  - **Cardano**: Aiken validators for public state and anchoring.
  - **Midnight**: Compact contracts for private data and ZK proofs.
- **Storage**: IPFS (Pinata) for media.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment:
   - Copy `.env.example` to `.env`
   - Set `VITE_BLOCKFROST_PROJECT_ID` and `VITE_PINATA_JWT`
3. Run development server:
   ```bash
   npm run dev
   ```

## Architecture
- `src/contracts`: Smart contracts (Aiken/Compact).
- `src/services`: Blockchain and API integrations.
- `src/components`: UI components.
- `src/pages`: Application routes.

## Demo Credentials
- **Alice**: `alice` / `pass123` (Public/Defense)
- **Bob**: `bob` / `pass123` (Defense Group `def-001`)
