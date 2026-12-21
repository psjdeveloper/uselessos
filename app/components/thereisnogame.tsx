
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Ghost, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const messages = [
  "I told you. THERE IS NO GAME.",
  "Stop clicking things!",
  "Are you seriously still here?",
  "This is getting embarrassing.",
  "You have successfully accomplished absolutely nothing.",
  "The developer specifically asked you not to play.",
  "I'm calling the duck.",
  "Please go outside. Respectfully.",
];

export function ThereIsNoGame() {
  const [clicks, setClicks] = useState(0);
  const [message, setMessage] = useState(
    "There is no game here. Please leave."
  );
  const [showSecret, setShowSecret] = useState(false);
  const [showExit, setShowExit] = useState(false);

  function handleClick() {
    const next = clicks + 1;
    setClicks(next);

    setMessage(messages[Math.floor(Math.random() * messages.length)]);

    if (next === 3) {
      toast.error("STOP PLAYING.");
    }

    if (next === 5) {
      setShowSecret(true);
      toast("You found something. Unfortunately.");
    }

    if (next === 10) {
      setShowExit(true);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black p-6 text-white">

      <div className="absolute left-5 top-5 text-xs text-gray-600">
        NOT_A_GAME.exe
      </div>

      <motion.div
        key={message}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 max-w-lg text-center"
      >
        <Ghost size={42} className="mx-auto mb-5 text-gray-500" />

        <h1 className="mb-4 text-3xl font-black tracking-widest sm:text-5xl">
          THERE IS NO GAME
        </h1>

        <p className="text-gray-400">{message}</p>
      </motion.div>

      <button
        onClick={handleClick}
        className="rounded border border-gray-700 bg-gray-900 px-6 py-3 text-sm text-gray-300 transition hover:border-gray-400 hover:bg-gray-800"
      >
        Do absolutely nothing
      </button>

      <p className="mt-5 text-xs text-gray-700">
        Interactions detected: {clicks}
      </p>

      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="mt-8 rounded-lg border border-green-900 bg-green-950/40 p-5 text-center"
          >
            <AlertCircle className="mx-auto mb-2 text-green-400" />

            <h2 className="font-bold text-green-400">
              SECRET DISCOVERED
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Congratulations. You discovered absolutely nothing.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showExit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="w-full max-w-sm rounded-xl border border-gray-700 bg-gray-900 p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold">Exit Game?</h2>

                <button onClick={() => setShowExit(false)}>
                  <X size={18} />
                </button>
              </div>

              <p className="text-sm text-gray-400">
                You cannot exit a game that does not exist.
              </p>

              <button
                onClick={() => {
                  setShowExit(false);
                  setClicks(0);
                  setMessage("Welcome back. There is still no game.");
                  setShowSecret(false);
                  toast("Your non-progress has been reset.");
                }}
                className="mt-5 w-full rounded bg-gray-700 p-2 text-sm hover:bg-gray-600"
              >
                Fine. Continue not playing.
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-5 text-xs text-gray-700">
        Version 0.0.0 | No gameplay included
      </div>
    </div>
  );
}
