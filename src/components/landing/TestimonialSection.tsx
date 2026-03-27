"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function TestimonialSection() {
  return (
    <motion.section
      className="bg-[#dce5f7] py-20 text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto w-full max-w-[900px] px-5 md:px-8">
        <motion.p
          className="text-6xl font-black leading-none text-[#3f7d40]"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, repeatType: "loop" }}
        >
          &quot;
        </motion.p>
        <motion.p
          className="mx-auto mt-3 max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#1f2937]"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          &quot;TwoGrow turned our communication from a chore into a ritual. It
          is the most beautiful part of our day.&quot;
        </motion.p>
        <motion.div
          className="mt-8 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="h-11 w-11 overflow-hidden rounded-full bg-white ring-2 ring-[#b8c9ec]">
            <Image
              src="/images/onboard/couples.png"
              alt="Sarah and Marcus"
              width={100}
              height={100}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="text-left">
            <p className="font-extrabold text-[#1f2937]">Sarah & Marcus</p>
            <p className="text-sm text-[#6b7280]">Members since 2023</p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
