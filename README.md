# ChainStake Pro

Multi-chain staking platform with real-time blockchain analytics.

**IMPORTANT:** This is an independent third-party platform. NOT an official Nansen service.

## Features

- Multi-chain support (Solana, Ethereum, Polygon)
- Real-time price feeds via Nansen API
- Staking APY calculations
- Secure backend API architecture
- Wallet connection interface

## Architecture

### Backend (Port 5000)
- Node.js/Express server
- Secures Nansen API key (not exposed to frontend)
- Proxies API requests with proper authentication
- Fallback data for development

### Frontend (Port 3000)
- React application
- Connects to backend API only
- No API keys in client code
- Responsive design

## Nansen API Compliance

✅ **Attribution**: "Powered by Nansen API" with backlink to nansen.ai  
✅ **Branding**: Removed "Nansen" from platform name  
✅ **Disclaimers**: Clear third-party service messaging  
✅ **Security**: API key secured on backend server  
✅ **Official Links**: Direct users to app.nansen.ai/stake  

## API Endpoints Used

- `/tokens/{chain}/overview` - Price and market data
- `/tokens/{chain}/metrics` - TVL and transaction metrics

## Installation

### Backend
```bash
