"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function LandingHeader() {
  return (
    <motion.header
      className="mx-auto flex w-full items-center justify-between bg-white/90 px-5 py-5 fixed top-0 z-50 backdrop-blur-sm md:px-20 lg:px-36"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-xl font-extrabold tracking-tight text-[#2f6c3f]">
        TwoGrow
      </p>
      <nav className="hidden items-center gap-10 text-sm font-semibold text-[#4b5563] md:flex">
        <motion.a
          className="text-[#1f2937] underline decoration-[#2f6c3f] decoration-2 underline-offset-8"
          href="#features"
          whileHover={{ y: -2 }}
        >
          Features
        </motion.a>
        <motion.a
          className="hover:text-[#1f2937]"
          href="#philosophy"
          whileHover={{ y: -2 }}
        >
          Our Philosophy
        </motion.a>
      </nav>
      <motion.div
        whileHover={{ y: -1, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link
          href="/signin"
          className="rounded-xl bg-[#3f7d40] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#356e36]"
        >
          Get Started
        </Link>
      </motion.div>
    </motion.header>
  );
}
