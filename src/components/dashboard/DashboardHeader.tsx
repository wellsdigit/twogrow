"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export function DashboardHeader() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] tracking-tight mb-1">
            Hello, you both
          </h1>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
            {currentDate}
          </p>
        </div>
        <div className="hidden md:flex bg-[#E8F3EB] text-[#2A5C3B] text-xs font-bold px-3 py-1.5 rounded-full items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#2A5C3B] animate-pulse"></span>
          ON TRACK
        </div>
      </div>

      <div className="flex items-start md:items-center gap-3 bg-[#F0F2FC] text-[#3b4b8c] px-5 py-4 rounded-xl">
        <div className="bg-white/80 p-2 rounded-full shrink-0">
          <Lightbulb size={20} className="text-[#E68A3D]" />
        </div>
        <p className="text-sm font-medium">
          &quot;Taking 5 minutes to listen without intent to reply builds deep
          emotional safety.&quot;
        </p>
      </div>
    </div>
  );
}
