"use client";

import { motion } from "framer-motion";

export function StatusCard() {
  return (
    <div className="bg-[#3D6345] text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
      <div className="absolute right-0 top-0 opacity-10 pointer-events-none scale-150 transform translate-x-12 translate-y-[-10px]">
        <svg fill="currentColor" width="160" height="160" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <div className="relative z-10">
        <h3 className="text-xs font-bold tracking-widest text-[#A3C4AC] mb-1">
          CURRENT STATE
        </h3>
        <h2 className="text-3xl font-bold mb-6">On track</h2>

        <div className="space-y-2">
          <div className="h-2 w-full bg-[#2A4731] rounded-full overflow-hidden">
            <div
              style={{ width: "85%" }}
              className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
            />
          </div>
          <p className="text-xs font-medium text-[#A3C4AC]">
            85% Consistency this week
          </p>
        </div>
      </div>
    </div>
  );
}
