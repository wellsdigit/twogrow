"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function FeaturesSection() {
  return (
    <motion.section
      id="features"
      className="bg-[#e8edf9] py-20"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <motion.h2
          className="text-5xl font-extrabold tracking-[-0.025em] text-[#111827]"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Designed for Depth.
        </motion.h2>
        <motion.p
          className="mt-4 max-w-2xl text-lg leading-8 text-[#6b7280]"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          We stripped away the noise to leave only what matters: your growth as
          a couple.
        </motion.p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <motion.article
            className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            whileHover={{ y: -6 }}
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff5ec] text-xl">
              ✉
            </div>
            <h3 className="text-3xl font-extrabold tracking-[-0.02em] text-[#1f2937]">
              Daily Check-ins
            </h3>
            <p className="mt-4 text-base leading-7 text-[#6b7280]">
              Log calls, emotions, and progress in seconds. Small daily
              investments yield a lifetime of returns.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-[#0f172a]">
              <Image
                src="/images/onboard/register.png"
                alt="Daily check-in preview"
                width={400}
                height={230}
                className="h-[130px] w-full object-cover opacity-90"
              />
            </div>
          </motion.article>

          <motion.article
            className="rounded-3xl bg-[#315f2e] p-7 text-white shadow-[0_16px_40px_rgba(31,41,55,0.25)]"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.13 }}
            whileHover={{ y: -6 }}
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#5a8459] text-xl">
              ☑
            </div>
            <h3 className="text-3xl font-extrabold tracking-[-0.02em]">
              Weekly Reflections
            </h3>
            <p className="mt-4 text-base leading-7 text-[#d6e7d7]">
              A sacred space to synthesize your week. Find common ground through
              guided prompts designed by relationship experts.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-[#102019]">
              <Image
                src="/images/onboard/couples.png"
                alt="Weekly reflection preview"
                width={400}
                height={230}
                className="h-[130px] w-full object-cover opacity-80"
              />
            </div>
          </motion.article>

          <motion.article
            className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.21 }}
            whileHover={{ y: -6 }}
          >
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f4dfd0] text-xl">
              ↗
            </div>
            <h3 className="text-3xl font-extrabold tracking-[-0.02em] text-[#1f2937]">
              Relationship Pulse
            </h3>
            <p className="mt-4 text-base leading-7 text-[#6b7280]">
              Simple, grounding feedback on your connection patterns. See your
              growth visualized through elegant, quiet data.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-[#111827]">
              <Image
                src="/images/onboard/register.png"
                alt="Relationship pulse preview"
                width={400}
                height={230}
                className="h-[130px] w-full object-cover opacity-95"
              />
            </div>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
