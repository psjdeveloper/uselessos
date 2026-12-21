"use client";
import { useState, useEffect } from "react";

export function Time() {
const [time, setTime] = useState(new Date()); 
useEffect(
  () => {
 const interval =    setInterval(() => {
        setTime(new Date());
    }, 1000); 
     return () => clearInterval(interval);
  }, 
  []
);

return (
    <div className="text-black font-bold p-4 shadow-xl text-2xl fixed top-4 left-1/2 -translate-x-1/2 bg-grey-400">
        {time.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })}
    </div>
)
}