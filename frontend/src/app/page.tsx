"use client";
import { motion } from "framer-motion";
import { usePrivy } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const { login, authenticated } = usePrivy();
  const router = useRouter();
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (authenticated) {
      const messages = [
        "> Privy/Particle Auth Success...",
        "> Initializing ERC-4337 Account...",
        "> Syncing EIP-712 Intent Ledger...",
        "> Access Granted: Meridian Protocol v1.0",
      ];
      messages.forEach((msg, i) => {
        setTimeout(() => setLogs((prev) => [...prev, msg]), i * 800);
      });
      setTimeout(() => router.push("/seller"), 4000);
    }
  }, [authenticated, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-terminal font-mono">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-2xl p-8 border border-glass bg-glass backdrop-blur-md rounded-lg">
        <h1 className="text-4xl mb-6">MERIDIAN_PROTOCOL</h1>
        {!authenticated ? (
          <button onClick={login} className="px-6 py-3 border border-terminal hover:bg-terminal hover:text-black transition-all">
            INITIATE_HANDSHAKE
          </button>
        ) : (
          <div className="space-y-2">
            {logs.map((log, i) => (
              <p key={i} className="animate-pulse">{log}</p>
            ))}
          </div>
        )}
      </motion.div>
    </main>
  );
}
