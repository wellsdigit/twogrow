"use client";

import { motion } from "framer-motion";
import {
  PlusCircle,
  Link as LinkIcon,
  ArrowRight,
  Shield,
  LogIn,
  HelpCircle,
} from "lucide-react";

export function ConnectionStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="w-full max-w-[1000px] mx-auto flex flex-col items-center pb-8 pt-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-900 mb-4 tracking-tight">
          TwoGrow
        </h1>
        <p className="text-slate-600 text-[15px] max-w-lg mx-auto leading-relaxed">
          Your shared space for growth, connection, and understanding. How would
          you like to begin?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-16">
        {/* Left Card: Start Fresh */}
        <div className="relative overflow-hidden bg-[#eff4ff] rounded-[32px] p-10 flex flex-col min-h-[460px]">
          <div className="flex items-center gap-2 text-green-700 text-[11px] font-bold tracking-widest mb-8 uppercase">
            <PlusCircle size={16} />
            <span>Start Fresh</span>
          </div>

          <h2 className="text-[28px] font-bold text-slate-900 mb-8 tracking-tight">
            Create a new couple space
          </h2>

          <div className="space-y-6 flex-1 relative z-10 w-full max-w-[280px]">
            <div>
              <label className="block text-[13px] font-semibold text-slate-600 mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="e.g. Alex"
                className="w-full bg-[#dbe6fd] border border-[#c8d7f7] rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500/30 placeholder:text-slate-500"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-slate-600 mb-2">
                Partner's Name
              </label>
              <input
                type="text"
                placeholder="e.g. Jordan"
                className="w-full bg-[#dbe6fd] border border-[#c8d7f7] rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500/30 placeholder:text-slate-500"
              />
            </div>

            <button
              onClick={onNext}
              className="mt-6 bg-[#426b3a] text-white py-3.5 px-6 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[#34572e] transition shadow-md w-max"
            >
              Create space <ArrowRight size={18} />
            </button>
          </div>

          {/* Decorative image placeholder (simulating the couple holding hands) */}
          <div className="absolute -bottom-8 -right-8 w-64 h-64 opacity-90 pointer-events-none origin-bottom-right rotate-[-5deg]">
            <div className="w-full h-full bg-gradient-to-tr from-green-900/10 to-transparent rounded-tl-[100px]" />
            <div className="absolute inset-x-8 bottom-0 top-16 bg-gradient-to-t from-[#eff4ff] to-transparent z-10" />
          </div>
        </div>

        {/* Right Column: Join Existing & Security Banner */}
        <div className="flex flex-col gap-6">
          {/* Join Card */}
          <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-sm flex flex-col flex-1">
            <div className="flex items-center gap-2 text-amber-700 text-[11px] font-bold tracking-widest mb-8 uppercase">
              <LinkIcon size={16} />
              <span>Join Existing</span>
            </div>

            <h2 className="text-[28px] font-bold text-slate-900 mb-3 tracking-tight">
              Have an invite?
            </h2>
            <p className="text-slate-500 text-[15px] mb-8 leading-relaxed">
              Paste the link your partner shared with you to enter your private
              sanctuary.
            </p>

            <div className="flex-1">
              <label className="block text-[13px] font-semibold text-slate-600 mb-2">
                Invite Link
              </label>
              <textarea
                placeholder="https://twogrow.app/join/..."
                rows={3}
                className="w-full bg-[#eff4ff] border-none rounded-xl px-4 py-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 resize-none font-medium placeholder:text-slate-400"
              />
            </div>

            <button
              onClick={onNext}
              className="w-full bg-[#fedcc5] text-[#8e451b] py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#fbd0b4] transition mt-6"
            >
              Join couple <LogIn size={18} className="translate-y-[1px]" />
            </button>
          </div>

          {/* Private Banner */}
          <div className="bg-[#dce6fa] rounded-3xl p-6 flex gap-5 items-center">
            <div className="w-[52px] h-[52px] rounded-full bg-[#c6d7f3] flex items-center justify-center shrink-0">
              <Shield size={24} className="text-[#3b5e33]" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-[15px] mb-1">
                End-to-End Private
              </h4>
              <p className="text-[13px] text-slate-600 leading-snug">
                Your logs and connection stats are only visible to you and your
                partner.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Indicator */}
      <div className="flex flex-col items-center gap-4 relative w-full">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-8 rounded-full bg-[#426b3a]" />
          <div className="h-1.5 w-8 rounded-full bg-blue-100" />
          <div className="h-1.5 w-8 rounded-full bg-blue-100" />
        </div>
        <p className="text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase">
          Step 1 of 3: Connection
        </p>

        {/* Help icon on the right */}
        <button className="absolute right-0 top-1 text-slate-400 flex items-center justify-center w-8 h-8 rounded-full hover:bg-slate-200 transition">
          <HelpCircle size={20} />
        </button>
      </div>
    </div>
  );
}
