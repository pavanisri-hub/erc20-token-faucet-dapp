# ERC-20 Token Faucet DApp

## 🎯 Project Overview

A Full-Stack Decentralized Application (DApp) featuring an ERC-20 token faucet with rate limiting and MetaMask wallet integration. Users can request test tokens with built-in cooldown periods to prevent abuse.

## ✨ Features

- 🪙 **Custom ERC-20 Token**: Fully compliant ERC-20 token implementation
- 💧 **Smart Faucet Contract**: Automated token distribution with rate limiting
- ⏱️ **Rate Limiting**: Prevents spam with configurable cooldown periods
- 🦊 **MetaMask Integration**: Seamless wallet connection
- ⚛️ **React Frontend**: Modern, responsive user interface
- 🔐 **Secure**: Built with security best practices
- 📊 **Real-time Updates**: Live balance and transaction status

## 🏗️ Project Structure

```
erc20-token-faucet-dapp/
├── contracts/              # Smart contracts
│   ├── FaucetToken.sol    # ERC-20 token contract
│   └── TokenFaucet.sol    # Faucet contract with rate limiting
├── scripts/               # Deployment scripts
│   └── deploy.js
├── test/                  # Smart contract tests
│   └── Faucet.test.js
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── hardhat.config.js      # Hardhat configuration
└── package.json
```

## 🛠️ Technology Stack

### Smart Contracts
- Solidity ^0.8.20
- Hardhat
- OpenZeppelin Contracts
- Ethers.js

### Frontend
- React 18
- Ethers.js v6
- CSS3
- MetaMask SDK

## 📋 Prerequisites

- Node.js >= 16.x
- npm or yarn
- MetaMask browser extension
- Git

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pavanisri-hub/erc20-token-faucet-dapp.git
cd erc20-token-faucet-dapp
```

### 2. Install Dependencies

```bash
# Install smart contract dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Configure Environment

Create a `.env` file in the root directory:

```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=your_sepolia_rpc_url
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 4. Compile Smart Contracts

```bash
npx hardhat compile
```

### 5. Run Tests

```bash
npx hardhat test
```

### 6. Deploy to Local Network

```bash
# Terminal 1: Start local blockchain
npx hardhat node

# Terminal 2: Deploy contracts
npx hardhat run scripts/deploy.js --network localhost
```

### 7. Deploy to Sepolia Testnet

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### 8. Start Frontend

```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## 📝 Smart Contract Details

### FaucetToken.sol

- **Name**: FaucetToken
- **Symbol**: FCT
- **Decimals**: 18
- **Initial Supply**: 1,000,000 FCT
- **Standard**: ERC-20

### TokenFaucet.sol

- **Request Amount**: 10 FCT per request
- **Cooldown Period**: 24 hours
- **Owner Functions**: Withdraw, update cooldown, pause/unpause
- **Security**: ReentrancyGuard, Pausable

## 🎮 Usage

### For Users

1. **Connect Wallet**: Click "Connect Wallet" button
2. **Check Eligibility**: View remaining cooldown time
3. **Request Tokens**: Click "Request Tokens" when eligible
4. **Confirm Transaction**: Approve transaction in MetaMask
5. **Receive Tokens**: Tokens will appear in your wallet

### For Contract Owner

```javascript
// Update cooldown period (in seconds)
await faucet.updateCooldownTime(86400); // 24 hours

// Update request amount
await faucet.updateRequestAmount(ethers.parseEther("5"));

// Pause faucet
await faucet.pause();

// Unpause faucet
await faucet.unpause();

// Withdraw tokens
await faucet.withdrawTokens(ethers.parseEther("1000"));
```

## 🧪 Testing

Run the comprehensive test suite:

```bash
npx hardhat test
```

Run with gas reporting:

```bash
REPORT_GAS=true npx hardhat test
```

Run with coverage:

```bash
npx hardhat coverage
```

## 🌐 Deployment Addresses

### Sepolia Testnet

- **FaucetToken**: `0x...` (will be updated after deployment)
- **TokenFaucet**: `0x...` (will be updated after deployment)

## 📱 Features Demonstration

### Rate Limiting

- Users can only request tokens once every 24 hours
- Countdown timer shows remaining wait time
- Smart contract enforces cooldown at blockchain level

### Wallet Integration

- Automatic MetaMask detection
- Account change detection
- Network switching support
- Transaction confirmation feedback

### User Experience

- Real-time balance updates
- Loading states during transactions
- Error handling and user feedback
- Responsive design for all devices

## 🔒 Security Features

- ✅ ReentrancyGuard protection
- ✅ Access control (Ownable)
- ✅ Pausable emergency stop
- ✅ Input validation
- ✅ Rate limiting per address
- ✅ Safe math operations

## 📜 License

MIT License

## 👨‍💻 Author

Pavani Sri
- GitHub: [@pavanisri-hub](https://github.com/pavanisri-hub)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, please open an issue in the GitHub repository.

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract libraries
- Hardhat for development environment
- React team for the frontend framework
- MetaMask for wallet integration

---

**Note**: This is a testnet application. Never use real mainnet private keys for testing!
