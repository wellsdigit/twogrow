"use client";

import { motion } from "framer-motion";
import { User, Lock, Pencil } from "lucide-react";

export function ProfileStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="w-full max-w-120">
      <div className="flex flex-col items-center mb-8">
        <p className="text-sm font-semibold tracking-wider text-green-800 uppercase mb-2 text-center">
          Step 2 of 3
        </p>
        <h1 className="text-3xl font-semibold text-green-900 text-center mb-4">
          Profile
        </h1>
        <div className="flex items-center gap-2">
          <div className="h-1 w-6 rounded-full bg-green-200" />
          <div className="h-1 w-6 rounded-full bg-green-800" />
          <div className="h-1 w-6 rounded-full bg-blue-100" />
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl p-8 shadow-sm border border-slate-100 w-full space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Complete your profile
          </h2>
          <p className="text-slate-500">
            This information is only visible to you and your partner within your
            private sanctuary.
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wider">
            Profile Picture
          </label>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-slate-500 flex items-center justify-center relative overflow-hidden ring-4 ring-white shadow-sm">
                <User size={48} className="text-white opacity-50 mb-2" />
                <div className="absolute bottom-1 w-full text-center text-[10px] text-white/70 font-medium tracking-wide">
                  Safe Personal
                </div>
              </div>
              <button
                type="button"
                className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-1.5 rounded-full shadow-md hover:bg-orange-600 transition"
              >
                <Pencil size={14} />
              </button>
            </div>
            <div>
              <p className="font-semibold text-slate-800 mb-1">
                Upload a photo
              </p>
              <p className="text-sm text-slate-500 leading-relaxed max-w-50">
                Recommended: Square image, max 2MB. This helps your partner
                identify your entries.
              </p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wider">
            Your Display Name
          </label>
          <input
            type="text"
            placeholder="What does your partner call you?"
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="bg-slate-100/50 border border-slate-200 rounded-xl p-4 flex gap-4 items-start">
          <div className="mt-0.5">
            <Lock size={18} className="text-green-800" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-1">
              Privacy First
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Your profile details are encrypted and shared exclusively with
              your connected partner. We never use this for marketing or
              third-party tracking.
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="bg-[#426b3a] text-white py-3.5 px-6 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[#34572e] transition shadow-sm"
        >
          Continue to Setup
          <motion.span
            initial={{ x: 0 }}
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            &rarr;
          </motion.span>
        </button>
      </div>

      <div className="mt-8 flex items-center justify-between text-xs text-slate-400 font-medium uppercase tracking-widest">
        <span>Building a stronger foundation</span>
        <div className="space-x-4 normal-case tracking-normal text-slate-500">
          <a href="#" className="hover:text-slate-800 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-800 transition">
            Need Help?
          </a>
        </div>
      </div>
      <button
        onClick={onBack}
        className="mt-8 text-sm text-slate-400 font-medium hover:text-slate-600 flex items-center gap-1 mx-auto"
      >
        &larr; Back to Profile
      </button>
    </div>
  );
}
