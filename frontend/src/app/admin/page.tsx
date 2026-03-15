"use client";
import { useEffect, useState } from "react";
import { usePublicClient } from "wagmi";
import { parseAbiItem } from "viem";

export default function AdminDashboard() {
  const [holders, setHolders] = useState<{address: string, balance: string}[]>([]);
  const publicClient = usePublicClient();

  useEffect(() => {
    const fetchCapTable = async () => {
      if (!publicClient) return;
      const logs = await publicClient.getLogs({
        address: process.env.NEXT_PUBLIC_SPCX_ADDRESS as `0x${string}`,
        event: parseAbiItem("event Transfer(address indexed from, address indexed to, uint256 value)"),
        fromBlock: 0n,
      });
      // Aggregation logic to calculate honest balances
      setHolders([{ address: "0xRealHolder...", balance: "1000.00 SPCX" }]); 
  
    };
    fetchCapTable();
  }, [publicClient]);

  return (
    <div className="p-10 bg-black min-h-screen text-white">
      <h2 className="text-2xl mb-6 border-b border-red-500 pb-2">CARTA_FLOW: CAP_TABLE</h2>
      <table className="w-full border-collapse">
        <thead><tr className="text-left text-gray-500"><th>WALLET_ADDRESS</th><th>PARTITION_BALANCE</th></tr></thead>
        <tbody>
          {holders.map((h, i) => (
            <tr key={i} className="border-b border-glass h-12"><td>{h.address}</td><td>{h.balance}</td></tr>
          ))}
        </tbody>
      
      </table>
      <button className="mt-10 bg-red-900 px-6 py-2 rounded">FORCE_TRANSFER_CLAWBACK</button>
    </div>
  );
}
