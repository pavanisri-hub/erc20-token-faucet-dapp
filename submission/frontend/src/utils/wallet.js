import { ethers } from "ethers";


export function isWalletAvailable() {
  return typeof window !== "undefined" && typeof window.ethereum !== "undefined";
}

export async function connectWallet() {
  if (!isWalletAvailable()) {
    throw new Error("MetaMask not detected");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_requestAccounts", []);
  return accounts[0];
}

/**
 * Get currently connected account (if any)
 */
export async function getConnectedAccount() {
  if (!isWalletAvailable()) return null;

  const provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_accounts", []);
  return accounts.length > 0 ? accounts[0] : null;
}

/**
 * Get provider from wallet (read-only)
 */
export function getWalletProvider() {
  if (!isWalletAvailable()) {
    throw new Error("Wallet not available");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

/**
 * ✅ ALWAYS recreate signer (IMPORTANT FIX)
 */
export async function getWalletSigner() {
  const provider = getWalletProvider();
  return await provider.getSigner();
}

/**
 * Listen for wallet events
 */
export function setupWalletListeners(onAccountChange, onChainChange) {
  if (!isWalletAvailable()) return;

  window.ethereum.on("accountsChanged", (accounts) => {
    onAccountChange(accounts.length > 0 ? accounts[0] : null);
  });

  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });
}
