"use client";
import { useEffect, useState } from "react";

export default function SolverTerminal() {
  const [mempool, setMempool] = useState<any[]>([]);

  useEffect(() => {
    const ws = new WebSocket(process.env.NEXT_PUBLIC_WS_URL!);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "NEW_INTENT") setMempool(prev => [data, ...prev]);
    };
    // Fix: isolated to prevent connection drops on selection
    return () => ws.close();
  }, []);

  return (
    <div className="flex h-screen bg-black text-terminal p-4 font-mono">
      <div className="w-1/3 border-r border-glass p-4 overflow-y-auto">
        <h3 className="mb-4 text-gray-500">MEMPOOL_LEDGER</h3>
        {mempool.map((intent, i) => (
          <div key={i} className="p-2 border-b border-glass cursor-pointer hover:bg-glass">
            {intent.id.slice(0, 8)} | {intent.amount} SPCX
          </div>
        ))}
      </div>
 
      <div className="flex-1 p-10">
        <h2 className="text-3xl mb-10">BLOOMBERG_SOLVER_TERMINAL</h2>
        <div className="p-10 border border-glass h-64 flex items-center justify-center">
          <p className="text-gray-600">SELECT_INTENT_TO_EXECUTE_SWAP</p>
        </div>
      </div>
    </div>
  );
}
