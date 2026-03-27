"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <motion.section
      className="mx-auto mt-20 grid w-full max-w-[1200px] gap-12 px-5 pb-20 pt-10 md:grid-cols-2 md:px-8 md:pt-16"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="flex flex-col justify-center"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="mb-8 inline-flex w-fit rounded-full bg-[#f4dfd0] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.09em] text-[#6b4b3f]"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          The Editorial Sanctuary
        </motion.p>
        <motion.h1
          className="max-w-xl text-5xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#111827] md:text-7xl"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.22 }}
        >
          Nurture Your Connection,{" "}
          <span className="text-[#3f7d40]">One Page</span> at a Time.
        </motion.h1>
        <motion.p
          className="mt-7 max-w-lg text-xl leading-8 text-[#4b5563]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          A living journal for modern couples. Show up daily, reflect weekly,
          and grow closer through simple, intentional rhythms.
        </motion.p>
        <motion.div
          className="mt-10 items-center flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/signin"
              className="rounded-xl bg-[#3f7d40] px-8 py-4 text-base font-extrabold text-white shadow-sm transition hover:bg-[#356e36]"
            >
              Start Your Sanctuary
            </Link>
          </motion.div>
          <motion.div
            className="rounded-xl bg-[#dce7ff] px-8 py-4 text-base font-extrabold text-[#3f7d40] transition hover:bg-[#cfddfb]"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link href="#philosophy" className="text-[#3f7d40]">
              Watch the Story
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative"
        initial={{ opacity: 0, x: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="relative overflow-hidden rounded-[24px] shadow-[0_20px_70px_rgba(15,23,42,0.2)] rotate-3"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.35 }}
        >
          <Image
            src="/images/landing/sanctuary.png"
            alt="Couple journal moment"
            width={850}
            height={950}
            className="h-[600px] w-full object-cover"
            priority
          />
        </motion.div>
        <motion.div className="absolute -bottom-6 left-4 rounded-2xl bg-white px-4 py-3 shadow-[0_16px_50px_rgba(0,0,0,0.2)] md:left-6">
          <p className="flex gap-2 text-sm font-extrabold text-[#1f2937]">
            <svg
              width={20}
              height={19}
              viewBox="0 0 20 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 18.35L8.55 17.05C6.86667 15.5333 5.475 14.225 4.375 13.125C3.275 12.025 2.4 11.0375 1.75 10.1625C1.1 9.2875 0.645833 8.48333 0.3875 7.75C0.129167 7.01667 0 6.26667 0 5.5C0 3.93333 0.525 2.625 1.575 1.575C2.625 0.525 3.93333 0 5.5 0C6.36667 0 7.19167 0.183333 7.975 0.55C8.75833 0.916667 9.43333 1.43333 10 2.1C10.5667 1.43333 11.2417 0.916667 12.025 0.55C12.8083 0.183333 13.6333 0 14.5 0C16.0667 0 17.375 0.525 18.425 1.575C19.475 2.625 20 3.93333 20 5.5C20 6.26667 19.8708 7.01667 19.6125 7.75C19.3542 8.48333 18.9 9.2875 18.25 10.1625C17.6 11.0375 16.725 12.025 15.625 13.125C14.525 14.225 13.1333 15.5333 11.45 17.05L10 18.35V18.35"
                fill="#904D00"
              />
            </svg>
            <span>Daily Rhythm Set</span>
          </p>
          <p className="mt-1 max-w-[220px] text-sm leading-5 text-[#6b7280]">
            &quot;Today&apos;s reflection helped us navigate a tough
            conversation with grace.&quot;
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
