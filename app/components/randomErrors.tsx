
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, X } from "lucide-react";
import { toast } from "sonner";

const errors = [
  {
    title: "Brain.exe stopped working",
    message: "Your computer tried to think. Unfortunately, it failed.",
  },
  {
    title: "Potato Overload",
    message: "Too many potatoes detected in your system.",
  },
  {
    title: "Reality Not Found",
    message: "The reality you requested does not exist.",
  },
  {
    title: "User Error",
    message: "The problem appears to be between the chair and keyboard.",
  },
  {
    title: "Duck.exe is missing",
    message: "Your duck has escaped. Please check the desktop.",
  },
  {
    title: "Windows has feelings",
    message: "Your operating system needs some emotional support.",
  },
];

export function RandomErrors() {
  const [error, setError] = useState<(typeof errors)[number] | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const scheduleError = () => {
      // Random delay between 20 and 60 seconds
      const delay = Math.random() * 40000 + 20000;

      timeout = setTimeout(() => {
        const randomError =
          errors[Math.floor(Math.random() * errors.length)];

        setError(randomError);

        toast.error("Something went wrong. Again.", {
          description: "UselessOS system notification",
        });

        scheduleError();
      }, delay);
    };

    scheduleError();

    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setError(null)}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.7, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="w-full max-w-sm overflow-hidden rounded-lg border border-red-500/40 bg-slate-900 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-red-600 p-3">
              <span className="flex items-center gap-2 font-bold">
                <AlertTriangle size={18} />
                System Error
              </span>

              <button onClick={() => setError(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="p-5">
              <h2 className="font-bold text-lg">
                {error.title}
              </h2>

              <p className="mt-2 text-sm text-slate-300">
                {error.message}
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => setError(null)}
                  className="rounded bg-red-600 px-5 py-2 text-sm font-bold hover:bg-red-500"
                >
                  Okay, whatever
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
