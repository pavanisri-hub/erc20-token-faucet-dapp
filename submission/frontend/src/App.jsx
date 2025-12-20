import { useEffect, useState } from "react";
import {
  connectWallet,
  getConnectedAccount,
  setupWalletListeners,
} from "./utils/wallet";

import {
  getBalance,
  requestTokens,
  canClaim,
  getRemainingAllowance,
} from "./utils/contracts";

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0");
  const [eligible, setEligible] = useState(false);
  const [allowance, setAllowance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // -----------------------------
  // Load blockchain state
  // -----------------------------
  async function loadData(address) {
    try {
      const [bal, can, allow] = await Promise.all([
        getBalance(address),
        canClaim(address),
        getRemainingAllowance(address),
      ]);

      setBalance(bal);
      setEligible(can);
      setAllowance(allow);
    } catch (err) {
      console.error(err);
    }
  }

  // -----------------------------
  // Connect wallet
  // -----------------------------
  async function handleConnect() {
    try {
      const addr = await connectWallet();
      setAccount(addr);
      await loadData(addr);
    } catch (err) {
      alert(err.message);
    }
  }

  // -----------------------------
  // Claim tokens
  // -----------------------------
  async function handleClaim() {
    try {
      setLoading(true);
      setMessage("⏳ Claiming tokens...");

      const txHash = await requestTokens();
      setMessage(`✅ Tokens claimed!\nTX Hash:\n${txHash}`);

      await loadData(account);
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  // -----------------------------
  // Auto-connect + polling
  // -----------------------------
  useEffect(() => {
    let poller;

    async function init() {
      const addr = await getConnectedAccount();
      if (addr) {
        setAccount(addr);
        await loadData(addr);

        // Poll blockchain every 8s
        poller = setInterval(() => {
          loadData(addr);
        }, 8000);
      }
    }

    init();

    setupWalletListeners(
      (acc) => {
        setAccount(acc);
        if (acc) loadData(acc);
      },
      () => window.location.reload()
    );

    return () => poller && clearInterval(poller);
  }, []);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h2>ERC-20 Token Faucet</h2>

      {!account ? (
        <button onClick={handleConnect}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Connected:</b> {account}</p>
          <p><b>Token Balance:</b> {balance}</p>
          <p><b>Can Claim:</b> {eligible ? "Yes" : "No"}</p>
          <p><b>Remaining Allowance:</b> {allowance}</p>

          <button
            onClick={handleClaim}
            disabled={!eligible || loading}
          >
            {loading ? "Claiming..." : "Claim Tokens"}
          </button>
        </>
      )}

      {message && (
        <pre style={{ marginTop: "1rem", whiteSpace: "pre-wrap" }}>
          {message}
        </pre>
      )}
    </div>
  );
}

export default App;
