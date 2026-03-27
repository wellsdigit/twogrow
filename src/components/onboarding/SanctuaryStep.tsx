"use client";

import { motion } from "framer-motion";
import { Phone, Sparkles, BookOpen, Book, RotateCcw } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

interface SettingItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  colorClass: string;
  hasInput?: boolean;
}

export function SanctuaryStep({
  onBack,
  onFinish,
}: {
  onBack: () => void;
  onFinish: () => void;
}) {
  const [settings, setSettings] = useState<SettingItem[]>([
    {
      id: "call",
      icon: <Phone size={20} />,
      title: "Daily Call",
      description: "A consistent moment to reconnect every day.",
      enabled: true,
      colorClass: "bg-green-700 text-white",
    },
    {
      id: "prayer",
      icon: <Sparkles size={20} />,
      title: "Prayer",
      description: "Fridays at 10:00 PM",
      enabled: false,
      colorClass: "bg-blue-100 text-blue-600",
    },
    {
      id: "bible",
      icon: <BookOpen size={20} />,
      title: "Bible Study",
      description: "Wednesdays at 10:00 PM",
      enabled: false,
      colorClass: "bg-slate-200 text-slate-600",
    },
    {
      id: "reading",
      icon: <Book size={20} />,
      title: "Daily Reading",
      description: "Target: 15 pages daily",
      enabled: false,
      colorClass: "bg-blue-100 text-blue-600",
      hasInput: true,
    },
    {
      id: "review",
      icon: <RotateCcw size={20} />,
      title: "Weekly Review",
      description: "Friday reflections & planning",
      enabled: false,
      colorClass: "bg-green-100 text-green-700",
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  return (
    <div className="w-full max-w-[560px]">
      <div className="mb-8">
        <div className="inline-block px-3 py-1 bg-green-200 text-green-900 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
          Step 3 of 3
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Define Your Sanctuary.
        </h1>
        <p className="text-slate-600 text-[15px] leading-relaxed max-w-[480px]">
          Choose the rhythms that will nourish your connection. These intentions
          create the space for you both to grow.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {settings.map((item) => (
          <motion.div
            key={item.id}
            initial={false}
            animate={{ scale: item.enabled ? 1.01 : 1 }}
            className={clsx(
              "rounded-2xl p-5 border shadow-sm transition-all duration-300",
              item.enabled
                ? "bg-white border-green-600 ring-1 ring-green-600/30"
                : "bg-white border-slate-100",
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={clsx(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                    item.colorClass,
                    !item.enabled && "opacity-60 grayscale",
                  )}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    className={clsx(
                      "font-extrabold text-[15px] mb-0.5 transition-colors",
                      item.enabled ? "text-slate-900" : "text-slate-700",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                onClick={() => toggleSetting(item.id)}
                className={clsx(
                  "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2",
                  item.enabled ? "bg-green-700" : "bg-slate-200",
                )}
                role="switch"
                aria-checked={item.enabled}
              >
                <span
                  aria-hidden="true"
                  className={clsx(
                    "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    item.enabled ? "translate-x-5" : "translate-x-0",
                  )}
                />
              </button>
            </div>

            {item.hasInput && item.enabled && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-slate-100"
              >
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Book Title
                </label>
                <input
                  type="text"
                  defaultValue="The 5 Love Languages"
                  className="w-full bg-blue-50 border-none rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 font-medium"
                />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={onFinish}
          className="w-full max-w-[400px] bg-[#426b3a] text-white py-4 px-6 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-[#34572e] transition shadow-md"
        >
          Finish setup
          <motion.span
            initial={{ x: 0 }}
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            &rarr;
          </motion.span>
        </button>
        <p className="mt-4 text-xs text-slate-500">
          You can always adjust these rhythms later in settings.
        </p>
      </div>

      {/* Back Button (Hidden but usable for demo purposes) */}
      <button
        onClick={onBack}
        className="mt-8 text-sm text-slate-400 font-medium hover:text-slate-600 flex items-center gap-1 mx-auto"
      >
        &larr; Back to Profile
      </button>
    </div>
  );
}
