"use client";
import { useState } from "react";
import { useSignTypedData } from "wagmi";
import ZkKycModal from "../../components/glass-engine/ZkKycModal";

export default function SellerPage() {
  const [amount, setAmount] = useState("");
  const { signTypedDataAsync } = useSignTypedData();

  const handleSign = async () => {
    const signature = await signTypedDataAsync({
      domain: { name: "Meridian", version: "1", chainId: 84532, verifyingContract: "0x..." },
      types: { Intent: [{ name: "amount", type: "uint256" }] }, 
      primaryType: "Intent",
      message: { amount: BigInt(amount) }
    });
    // POST signature to FastAPI backend
  };

  return (
    <div className="p-20 flex flex-col items-center">
      <ZkKycModal isOpen={true} />
      <div className="bg-glass p-10 rounded-xl border border-glass w-96">
        <label className="block mb-2">I want to sell</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-black border p-2 mb-6" placeholder="0.00 SPCX" />
        <button onClick={handleSign} className="w-full bg-terminal text-black font-bold py-3">SIGN_OFF_CHAIN_INTENT</button>
      </div>
    </div>
  );
}
