"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronRight,
  Phone,
  Smile,
  BookOpen,
  Church,
} from "lucide-react";
import { useState } from "react";

const tasks = [
  {
    id: "call",
    label: "Daily Call",
    description: "15-minute heart-to-heart",
    icon: Phone,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    id: "emotion",
    label: "Emotional Check-in",
    description: "Secure, Okay, Unsure, Alone",
    icon: Smile,
    color: "text-orange-500",
    bg: "bg-orange-50",
    hasSubOptions: true,
  },
  {
    id: "reading",
    label: "Reading Growth",
    description: "Chapter 4: The Love Languages",
    icon: BookOpen,
    color: "text-purple-500",
    bg: "bg-purple-50",
    hasInput: true,
  },
  {
    id: "spiritual",
    label: "Spiritual Log",
    description: "Shared prayer or reflection",
    icon: Church,
    color: "text-green-500",
    bg: "bg-green-50",
  },
];

export function DailyConnectionCard() {
  const [completed, setCompleted] = useState<string[]>(["emotion"]);
  const [emotionalState, setEmotionalState] = useState("secure");

  const toggleTask = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-[0_4px_5px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between xl:items-start mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle2 size={24} className="text-[#2A5C3B]" />
            Daily Connection
          </h2>
        </div>
        <div className="bg-[#E8F3EB] text-[#2A5C3B] text-xs font-bold px-3 py-1 rounded-full shrink-0">
          {completed.length}/{tasks.length} DONE
        </div>
      </div>

      <div className="space-y-4">
        {tasks.map((task, index) => {
          const isDone = completed.includes(task.id);

          return (
            <motion.div
              layout
              key={task.id}
              className={`rounded-2xl border ${
                isDone
                  ? "border-[#2A5C3B]/20 bg-[#F8FAF9]"
                  : "border-gray-100 bg-gray-50/50"
              } p-4 transition-all duration-300`}
            >
              <div
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => toggleTask(task.id)}
              >
                <div
                  className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-colors ${
                    isDone
                      ? "bg-[#2A5C3B] border-[#2A5C3B]"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {isDone && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <div className="flex-1">
                  <h3
                    className={`font-semibold text-base transition-colors ${
                      isDone
                        ? "text-gray-900 line-through decoration-gray-300"
                        : "text-gray-900"
                    }`}
                  >
                    {task.label}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {task.description}
                  </p>
                </div>
                <div className={`p-2 rounded-xl ${task.bg}`}>
                  <task.icon size={18} className={task.color} />
                </div>
              </div>

              {/* Sub-options for Emotion */}
              {task.hasSubOptions && isDone && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t border-gray-100"
                >
                  <p className="text-sm font-medium mb-3">
                    How are you feeling today?
                  </p>
                  <div className="flex gap-2">
                    {["Secure", "Okay", "Unsure", "Alone"].map((emotion) => {
                      const isSelected =
                        emotionalState.toLowerCase() === emotion.toLowerCase();
                      return (
                        <button
                          key={emotion}
                          onClick={(e) => {
                            e.stopPropagation();
                            setEmotionalState(emotion.toLowerCase());
                          }}
                          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                            isSelected
                              ? "bg-green-100 border-green-200 text-green-800 shadow-inner"
                              : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {emotion}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Has Input Logic (like reading pages) */}
              {task.hasInput && isDone && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-sm font-medium">Pages read:</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="0"
                      className="w-16 border border-gray-200 rounded-lg px-3 py-1 text-center text-sm font-bold shadow-inner"
                      defaultValue={12}
                    />
                    <span className="text-xs font-semibold text-gray-500">
                      Pgs
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
