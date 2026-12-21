
"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

export default function WrongCalculator() {
  const [display, setDisplay] = useState("0");

  const handleClick = (value: string) => {
    if (value === "AC") {
      setDisplay("0");
      return;
    }

    if (value === "=") {
      try {
        // Only allow basic arithmetic expressions
        if (!/^[0-9+\-*/(). ]+$/.test(display)) {
          setDisplay("Invalid mathematics!");
          return;
        }

        const result = Function(`"use strict"; return (${display})`)();

        if (!Number.isFinite(result)) {
          setDisplay("Math has left the chat.");
          return;
        }

        const wrongAnswers = [
          result + 1,
          result - 7,
          result * 2,
          result + 42,
          404,
        ];

        const wrongResult =
          wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)];

        setDisplay(String(wrongResult));
      } catch {
        setDisplay("Even I can't solve this.");
      }

      return;
    }

    setDisplay((prev) =>
      prev === "0" ? value : prev + value
    );
  };

  const buttons = [
    "AC", "(", ")", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "=",
  ];

  return (
    <div className="w-72 rounded-xl bg-zinc-900 p-4 text-white shadow-2xl">
      <div className="mb-4 flex items-center gap-2">
        <Calculator size={20} />
        <h2 className="font-bold">Wrong Calculator</h2>
      </div>

      <div className="mb-4 flex h-16 items-center justify-end overflow-hidden rounded-lg bg-zinc-800 px-3 text-2xl">
        {display}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() => handleClick(button)}
            className={`rounded-lg p-3 font-semibold transition hover:brightness-125 ${
              button === "="
                ? "bg-red-500"
                : button === "AC"
                ? "bg-orange-500"
                : "bg-zinc-700"
            }`}
          >
            {button}
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-zinc-400">
        Accuracy not guaranteed. Confidence: 100%.
      </p>
    </div>
  );
}
