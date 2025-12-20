import {
  connectWallet as _connectWallet,
} from "./wallet";

import {
  requestTokens as _requestTokens,
  getBalance as _getBalance,
  canClaim as _canClaim,
  getRemainingAllowance as _getRemainingAllowance,
} from "./contracts";

import addresses from "../../../deployment-addresses.json";

// Expose required interface for evaluation
window.__EVAL__ = {
  connectWallet: async () => {
    try {
      const address = await _connectWallet();
      return address;
    } catch (err) {
      throw new Error(err.message || "Wallet connection failed");
    }
  },

  requestTokens: async () => {
    try {
      const txHash = await _requestTokens();
      return txHash;
    } catch (err) {
      throw new Error(err.reason || err.message || "Token request failed");
    }
  },

  getBalance: async (address) => {
    try {
      const balance = await _getBalance(address);
      return balance;
    } catch {
      return "0";
    }
  },

  canClaim: async (address) => {
    return await _canClaim(address);
  },

  getRemainingAllowance: async (address) => {
    const allowance = await _getRemainingAllowance(address);
    return allowance;
  },

  getContractAddresses: async () => {
    return {
      token: addresses.token,
      faucet: addresses.faucet,
    };
  },
};
