"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function PhilosophySection() {
  return (
    <motion.section
      id="philosophy"
      className="bg-[#f2f5fd] py-24"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 md:grid-cols-2 md:px-8">
        <motion.div
          className="overflow-hidden rounded-[30px] shadow-[0_24px_55px_rgba(15,23,42,0.2)]"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
        >
          <Image
            src="/images/landing/philosophy.png"
            alt="The living journal philosophy"
            width={900}
            height={900}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.05 }}
        >
          <h2 className="text-5xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827]">
            The &quot;Living Journal&quot; Philosophy
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#4b5563]">
            Most apps feel like a chore - a list of tasks to check off. TwoGrow
            is different. We believe connection is organic, not transactional.
          </p>
          <p className="mt-4 text-lg leading-8 text-[#4b5563]">
            Our interface acts as an{" "}
            <span className="font-extrabold text-[#2f6c3f]">
              Editorial Sanctuary
            </span>
            . It is a breathable space designed to host your memories, your
            friction, and your ultimate growth.
          </p>
          <blockquote className="mt-8 border-l-4 border-[#f59e0b] pl-4 text-2xl font-bold leading-9 tracking-[-0.015em] text-[#1f2937]">
            &quot;Moving away from the transactional feel of other apps to
            something more organic and editorial.&quot;
          </blockquote>
        </motion.div>
      </div>
    </motion.section>
  );
}
