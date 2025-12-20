import { ethers } from "ethers";
import { getWalletProvider, getWalletSigner } from "./wallet";

// 🔹 Import ABIs
import TokenABI from "../../../artifacts/contracts/Token.sol/YourToken.json";
import FaucetABI from "../../../artifacts/contracts/TokenFaucet.sol/TokenFaucet.json";

// 🔹 Load deployed addresses
import addresses from "../../../deployment-addresses.json";

// -------------------------
// Provider (MetaMask ONLY)
// -------------------------
export async function getProvider() {
  const provider = getWalletProvider();
  if (!provider) {
    throw new Error("Wallet not connected");
  }
  return provider;
}

// -------------------------
// Token Contract
// -------------------------
export async function getTokenContract(withSigner = false) {
  const provider = withSigner
    ? await getWalletSigner()
    : await getProvider();

  return new ethers.Contract(
    addresses.token,
    TokenABI.abi,
    provider
  );
}

// -------------------------
// Faucet Contract
// -------------------------
export async function getFaucetContract(withSigner = false) {
  const provider = withSigner
    ? await getWalletSigner()
    : await getProvider();

  return new ethers.Contract(
    addresses.faucet,
    FaucetABI.abi,
    provider
  );
}

// -------------------------
// Read Token Balance
// -------------------------
export async function getBalance(address) {
  const token = await getTokenContract();
  const balance = await token.balanceOf(address);
  return balance.toString();
}

// -------------------------
// Can Claim?
// -------------------------
export async function canClaim(address) {
  const faucet = await getFaucetContract();
  return await faucet.canClaim(address);
}

// -------------------------
// Remaining Allowance
// -------------------------
export async function getRemainingAllowance(address) {
  const faucet = await getFaucetContract();
  const allowance = await faucet.remainingAllowance(address);
  return allowance.toString();
}

// -------------------------
// Request Tokens (WRITE)
// -------------------------
export async function requestTokens() {
  const faucet = await getFaucetContract(true);
  const tx = await faucet.requestTokens();
  await tx.wait();
  return tx.hash;
}

// -------------------------
// Listen to Events
// -------------------------
export async function listenToEvents(onClaimed) {
  const faucet = await getFaucetContract();
  faucet.on("TokensClaimed", (user, amount) => {
    if (onClaimed) onClaimed(user, amount.toString());
  });
}
