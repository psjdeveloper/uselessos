
"use client";

import { useState } from "react";
import { Send, Bot, Trash2 } from "lucide-react";

type Message = {
  role: "user" | "duck";
  text: string;
};

const responses = [
  "Have you tried turning your problems off and on again?",
  "Interesting question. Unfortunately, I am a duck.",
  "My professional advice: eat a sandwich.",
  "I asked another duck. He said no.",
  "That's above my pay grade. I get paid in breadcrumbs.",
  "Have you considered becoming a potato?",
  "Processing... Actually, never mind.",
  "Quack. That's all I have to say.",
  "Your question has been forwarded to absolutely nobody.",
];

export default function DuckAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "duck",
      text: "Quack! I'm Duck Assistant. Your unnecessarily confident AI companion. How can I confuse you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  function sendMessage() {
    if (!input.trim() || thinking) return;

    const question = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
    ]);

    setInput("");
    setThinking(true);

    setTimeout(() => {
      const answer =
        responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [
        ...prev,
        { role: "duck", text: answer },
      ]);

      setThinking(false);
    }, 1000);
  }

  function clearChat() {
    setMessages([
      {
        role: "duck",
        text: "Quack! Fresh conversation. I have already forgotten everything.",
      },
    ]);
  }

  return (
    <div className="flex h-[550px] w-full max-w-md flex-col overflow-hidden rounded-xl border border-yellow-700 bg-yellow-50 shadow-2xl">

      {/* Header */}
      <div className="flex items-center justify-between bg-yellow-400 p-4 text-yellow-950">
        <div className="flex items-center gap-2">
          <Bot size={22} />
          <div>
            <h2 className="font-bold">Duck Assistant</h2>
            <p className="text-xs">Professional nonsense since today</p>
          </div>
        </div>

        <button onClick={clearChat} title="Clear chat">
          <Trash2 size={19} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] rounded-xl p-3 text-sm ${
              message.role === "user"
                ? "self-end bg-blue-500 text-white"
                : "self-start bg-white text-gray-900 shadow"
            }`}
          >
            <p className="mb-1 text-xs font-bold opacity-60">
              {message.role === "user" ? "You" : "🦆 Duck"}
            </p>
            {message.text}
          </div>
        ))}

        {thinking && (
          <div className="self-start rounded-xl bg-white p-3 text-sm text-gray-500 shadow">
            🦆 Duck is thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex gap-2 border-t border-yellow-200 bg-white p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the duck something..."
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
        />

        <button
          type="submit"
          disabled={!input.trim() || thinking}
          className="rounded-lg bg-yellow-400 px-4 text-yellow-950 hover:bg-yellow-500 disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>

      <div className="bg-yellow-100 p-2 text-center text-xs text-yellow-800">
        Not powered by AI. Powered by breadcrumbs.
      </div>
    </div>
  );
}
