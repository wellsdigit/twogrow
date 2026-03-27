"use client";

import { motion } from "framer-motion";
import { TrendingUp, BookHeart } from "lucide-react";

export function HighlightsCard() {
  return (
    <div className="mt-2 text-left">
      <h3 className="text-xl font-bold text-gray-900 mb-4 px-1">
        Weekly Highlights
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Deep Talk Streak */}
        <div className="bg-[#EAF0FC] rounded-3xl p-5 border border-[#D5E1F9] shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-[#D5E1F9] p-2 rounded-lg text-[#3B5998]">
              <TrendingUp size={18} />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">
              Deep Talk Streak
            </h4>
          </div>

          <p className="text-sm text-gray-700 font-medium mb-5 leading-relaxed">
            You&apos;ve had meaningful conversations for{" "}
            <span className="font-bold text-gray-900">4</span> days straight!
          </p>

          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-[#EAF0FC] overflow-hidden">
              <img
                src="https://i.pravatar.cc/100?img=33"
                alt="User 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-[#EAF0FC] overflow-hidden">
              <img
                src="https://i.pravatar.cc/100?img=47"
                alt="User 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Journal Insight */}
        <div className="bg-[#E8F0EE] rounded-3xl p-5 border border-[#D1E2DA] shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-[#FFE5D4] p-2 rounded-lg text-[#C85A17]">
              <BookHeart size={18} />
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Journal Insight</h4>
          </div>

          <p className="text-sm text-gray-700 font-medium italic mb-5 leading-relaxed">
            &quot;We feel most connected when we pray together before bed.&quot;
          </p>

          <button className="text-xs font-bold text-[#A26D3B] hover:text-[#8b5a2b] tracking-wider uppercase transition-colors">
            Read Full Review
          </button>
        </div>
      </div>
    </div>
  );
}
