"use client";
import { useState } from "react";

export default function ZkKycModal({ isOpen }: { isOpen: boolean }) {
  const [verifying, setVerifying] = useState(false);
  const [status, setStatus] = useState("AWAITING_PROOF_GEN");

  const generateProof = async () => {
    setVerifying(true);
    setStatus("GENERATING_GROTH16_PROOF...");
    // Integration Point: outbound request to Sismo/Sindri
    setTimeout(() => {
      setVerifying(false);
      setStatus("PROOF_VERIFIED_ON_CHAIN");
    }, 3000);
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-glass p-8 border border-terminal w-96 text-center">
        <h3 className="text-xl mb-4">zk-KYC_COMPLIANCE_LOCK</h3>
        <p className="mb-6 text-gray-400">{status}</p>
        <button onClick={generateProof} disabled={verifying} className="px-6 py-2 border border-terminal text-terminal">
          {verifying ? "PROVING..." : "GENERATE_LOCAL_PROOF"}
        </button>
      </div>
    </div>
  );
}
