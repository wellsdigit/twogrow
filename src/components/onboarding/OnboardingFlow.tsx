"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ConnectionStep } from "./ConnectionStep";
import { ProfileStep } from "./ProfileStep";
import { SanctuaryStep } from "./SanctuaryStep";

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    };
  },
};

export function OnboardingFlow() {
  const [[page, direction], setPage] = useState([1, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const handleNext = () => paginate(1);
  const handleBack = () => paginate(-1);

  return (
    <>
      {page > 1 && (
        <header className="h-[80px] bg-white border-b border-slate-100 flex items-center justify-between px-8 absolute w-full top-0 left-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent">
              TwoGrow
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-50 transition">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white ring-1 ring-slate-200 shadow-sm" />
          </div>
        </header>
      )}

      <main
        className={`flex-1 w-full max-w-5xl mx-auto flex flex-col justify-center min-h-screen py-8 px-4 relative overflow-y-auto ${page > 1 ? "mt-[80px] min-h-[calc(100vh-80px)]" : ""}`}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {page === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="w-full h-full flex flex-col items-center"
            >
              <ConnectionStep onNext={handleNext} />
            </motion.div>
          )}
          {page === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="w-full h-full flex flex-col items-center"
            >
              <ProfileStep onBack={handleBack} onNext={handleNext} />
            </motion.div>
          )}
          {page === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="w-full h-full flex flex-col items-center"
            >
              <SanctuaryStep
                onBack={handleBack}
                onFinish={() => alert("Done!")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
