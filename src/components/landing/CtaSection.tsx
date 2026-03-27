"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function CtaSection() {
  return (
    <motion.section
      className="bg-[#f6f8ff] py-24 text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto w-full max-w-[900px] px-5 md:px-8">
        <motion.h2
          className="text-6xl font-extrabold tracking-[-0.03em] text-[#111827]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Ready to grow together?
        </motion.h2>
        <motion.p
          className="mx-auto mt-5 max-w-2xl text-xl leading-8 text-[#6b7280]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Join thousands of couples cultivating a deeper, more intentional
          connection every single day.
        </motion.p>
        <motion.div
          className="mt-10 inline-flex"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            href="/signin"
            className="rounded-xl bg-[#3f7d40] px-10 py-4 text-xl font-extrabold text-white shadow-sm transition hover:bg-[#356e36]"
          >
            Get Started for Free
          </Link>
        </motion.div>
        <motion.p
          className="mt-4 text-sm text-[#9ca3af]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          No credit card required. Cancel anytime.
        </motion.p>
      </div>
    </motion.section>
  );
}
