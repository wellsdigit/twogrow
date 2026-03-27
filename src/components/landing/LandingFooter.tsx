"use client";

import { motion } from "framer-motion";

export function LandingFooter() {
  return (
    <motion.footer
      className="border-t border-[#d8deef] bg-[#f6f8ff]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="text-2xl font-extrabold tracking-tight text-[#111827]">
            TwoGrow
          </p>
          <p className="mt-2 text-sm text-[#6b7280]">
            © 2026 TwoGrow. The Editorial Sanctuary.
          </p>
        </div>
        <div className="flex gap-8 text-sm font-semibold text-[#6b7280]">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Community</a>
        </div>
      </div>
    </motion.footer>
  );
}
