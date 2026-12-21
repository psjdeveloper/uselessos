"use client";

import { 
  Calculator ,
   BotMessageSquare,
    Dices,
     Check, 
     GlobeLock

} from "lucide-react";


export function TaskBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 bg-gray-700 flex items-center gap-4 text-black font-bold p-4 shadow-md gap-10">
      <a href="/calculator" aria-label="Calculator">
        <Calculator size={24} />
      </a>
      <a href="/duck-assistant">
      <BotMessageSquare />
      </a>
      <a href="/game">
      <Dices />
      </a>
      <a href="/tasks">
      <Check />
      </a>
      <a href="/browser">
      <GlobeLock />
      </a>
    </div>
  );
}