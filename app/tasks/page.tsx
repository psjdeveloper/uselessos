
"use client";

import { useState } from "react";
import {
  Trash2,
  Plus,
  Skull,
  CheckCircle,
  Clock,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

type Task = {
  id: number;
  title: string;
  status: "pending" | "completed";
};

const excuses = [
  "The task has been postponed until the next century.",
  "Your task has been eaten by a digital duck.",
  "The productivity department is currently sleeping.",
  "Task rejected. It looked suspicious.",
  "We have decided that this task is not worth the effort.",
  "Your task has gone on vacation.",
  "A potato has been assigned to this task.",
];

export default function TaskDestroyer() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [excuse, setExcuse] = useState(
    "Welcome! Your productivity is already disappointing."
  );

  function addTask() {
    if (!input.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: input.trim(),
        status: "pending",
      },
    ]);

    setInput("");
    setExcuse("Another responsibility. How unfortunate.");

    toast.success("Task added. We regret this decision.");
  }

  function destroyTask(id: number) {
    setTasks((prev) => prev.filter((task) => task.id !== id));

    setExcuse("Task successfully eliminated. Productivity avoided.");

    toast.error("Task has been destroyed.");
  }

  function completeTask(id: number) {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    setTasks((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "completed" }
          : item
      )
    );

    setExcuse("Congratulations. You have done something. Suspicious.");

    toast.success("Task completed. What a terrible achievement.");
  }

  function sabotage() {
    const randomExcuse =
      excuses[Math.floor(Math.random() * excuses.length)];

    setExcuse(randomExcuse);

    if (tasks.length > 0 && Math.random() > 0.5) {
      const randomTask =
        tasks[Math.floor(Math.random() * tasks.length)];

      if (randomTask.status === "pending") {
        setTasks((prev) =>
          prev.filter((task) => task.id !== randomTask.id)
        );

        toast.error("The system randomly destroyed a task.");
      }
    }
  }

  const pending = tasks.filter((task) => task.status === "pending").length;

  return (
    <div className="mx-auto min-h-screen w-full max-w-2xl bg-slate-950 p-5 text-white sm:p-8">

      {/* Header */}
      <div className="mb-7 flex items-center gap-3">
        <div className="rounded-xl bg-red-500/20 p-3 text-red-400">
          <Skull size={30} />
        </div>

        <div>
          <h1 className="text-2xl font-black">
            Task Destroyer
          </h1>
          <p className="text-xs text-slate-400">
            Your productivity's worst enemy.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Total tasks</p>
          <h2 className="mt-1 text-2xl font-bold">{tasks.length}</h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Pending</p>
          <h2 className="mt-1 text-2xl font-bold">{pending}</h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Completed</p>
          <h2 className="mt-1 text-2xl font-bold">
            {tasks.length - pending}
          </h2>
        </div>
      </div>

      {/* Add task */}
      <div className="mb-5 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
          placeholder="Enter another responsibility..."
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm outline-none focus:border-red-400"
        />

        <button
          onClick={addTask}
          className="rounded-lg bg-red-600 px-4 hover:bg-red-500"
          aria-label="Add task"
        >
          <Plus />
        </button>
      </div>

      {/* Excuse box */}
      <motion.div
        key={excuse}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4"
      >
        <p className="mb-1 text-xs font-bold text-yellow-400">
          SYSTEM EXCUSE
        </p>
        <p className="text-sm text-yellow-100">{excuse}</p>
      </motion.div>

      {/* Tasks */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold">Your unfortunate tasks</h2>

        <button
          onClick={sabotage}
          className="rounded-lg bg-purple-600 px-3 py-2 text-xs font-bold hover:bg-purple-500"
        >
          Sabotage my productivity
        </button>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 60, scale: 0.8 }}
              className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 p-3"
            >
              <button
                onClick={() => completeTask(task.id)}
                disabled={task.status === "completed"}
                className="text-green-400 disabled:opacity-50"
                title="Complete task"
              >
                <CheckCircle />
              </button>

              <span
                className={`min-w-0 flex-1 break-words text-sm ${
                  task.status === "completed"
                    ? "text-slate-500 line-through"
                    : ""
                }`}
              >
                {task.title}
              </span>

              <button
                onClick={() => destroyTask(task.id)}
                className="text-red-400 hover:text-red-300"
                title="Destroy task"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center">
            <Clock className="mx-auto mb-3 text-slate-500" size={32} />
            <p className="text-sm font-bold text-slate-300">
              No tasks. No responsibilities.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              The system is proud of you.
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 text-center text-xs text-slate-500">
        Task Destroyer v0.1 — Making procrastination productive since 2026.
      </div>
    </div>
  );
}
