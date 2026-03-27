"use client";

import { motion } from "framer-motion";

export function QuickConnectCard() {
  return (
    <div className="bg-[#FFE5D4] rounded-3xl p-6 shadow-sm border border-[#FFD5BC]">
      <h3 className="font-bold text-gray-900 mb-2">Quick Connect</h3>
      <p className="text-sm text-gray-700 font-medium mb-6 leading-relaxed">
        Feeling disconnected? Take 10 seconds to send a &quot;Thinking of
        you&quot; nudge.
      </p>

      <button className="w-full bg-[#2A1E17] text-white font-semibold py-3 px-4 rounded-xl shadow-[0_4px_14px_rgba(42,30,23,0.3)] hover:bg-black transition-colors active:scale-95 duration-200">
        Send Nudge
      </button>
    </div>
  );
}
