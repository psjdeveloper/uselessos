
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Search,
  Globe,
  X,
  Plus,
  Skull,
  Wifi,
} from "lucide-react";

const websites = [
  {
    domain: "potato.news",
    title: "Potato News Network",
    description: "Breaking news: A potato has refused to become french fries.",
  },
  {
    domain: "whyisthis.com",
    title: "Why Is This?",
    description: "We don't know either. Thanks for visiting.",
  },
  {
    domain: "nothing.store",
    title: "Nothing Store",
    description: "Buy absolutely nothing. Now with 200% less features!",
  },
  {
    domain: "404universe.net",
    title: "404 Universe",
    description: "The universe you're looking for cannot be found.",
  },
  {
    domain: "duckbook.com",
    title: "DuckBook",
    description: "Social networking exclusively for ducks.",
  },
  {
    domain: "complain.online",
    title: "Complain Online",
    description: "Your complaint has been ignored successfully.",
  },
];

const suggestions = [
  "How to become a professional potato",
  "Why is my keyboard judging me?",
  "Can ducks use Linux?",
  "How to download more RAM",
  "Where did my motivation go?",
  "How to uninstall Monday",
];

type Page = {
  title: string;
  domain: string;
  description: string;
};

export function UselessBrowser() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState<Page | null>(null);
  const [history, setHistory] = useState<Page[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    setHistory((old) => [...old.slice(0, historyIndex + 1), nextPage]);
    setHistoryIndex((old) => old + 1);
    setError(false);
    setLoading(false);
  };

  const search = () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(false);

    setTimeout(() => {
      const found = websites[
        Math.floor(Math.random() * websites.length)
      ];

      navigate({
        title: found.title,
        domain: found.domain,
        description: found.description,
      });
    }, 900);
  };

  const makeWorse = () => {
    const random = websites[
      Math.floor(Math.random() * websites.length)
    ];

    navigate({
      title: random.title,
      domain: random.domain,
      description: random.description,
    });
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1);
      setPage(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1);
      setPage(history[historyIndex + 1]);
    }
  };

  const home = () => {
    setPage(null);
    setError(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto overflow-hidden rounded-xl border border-gray-500 bg-[#dce8f5] shadow-2xl text-gray-900">

      {/* Browser title bar */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#0755a5] to-[#3c91d8] px-3 py-2 text-white">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Globe size={17} />
          Useless Browser
        </div>
        <div className="flex gap-2">
          <button onClick={home} title="Home"><Plus size={17} /></button>
          <button title="Close browser"><X size={17} /></button>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-300 bg-[#edf3fa] p-3">
        <button onClick={goBack} disabled={historyIndex <= 0}
          className="rounded p-2 hover:bg-blue-100 disabled:opacity-30">
          <ArrowLeft size={18} />
        </button>

        <button onClick={goForward} disabled={historyIndex >= history.length - 1}
          className="rounded p-2 hover:bg-blue-100 disabled:opacity-30">
          <ArrowRight size={18} />
        </button>

        <button onClick={makeWorse} className="rounded p-2 hover:bg-blue-100">
          <RotateCw size={18} />
        </button>

        <div className="flex min-w-[180px] flex-1 items-center gap-2 rounded border border-gray-300 bg-white px-3 py-2">
          <Globe size={16} className="text-blue-600" />
          <input
            value={page?.domain ?? ""}
            readOnly
            placeholder="You are nowhere..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <Wifi size={15} className="text-green-600" />
        </div>

        <button onClick={makeWorse}
          className="rounded bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700">
          Make Internet Worse
        </button>
      </div>

      {/* Main content */}
      <div className="min-h-[430px] bg-white p-6 sm:p-10">

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[330px] flex-col items-center justify-center gap-4"
            >
              <RotateCw className="animate-spin text-blue-600" size={40} />
              <p className="font-semibold">Searching for absolutely nothing...</p>
              <p className="text-sm text-gray-500">Please waste your time patiently.</p>
            </motion.div>
          ) : error ? (
            <motion.div key="error" className="flex min-h-[330px] flex-col items-center justify-center gap-3">
              <Skull size={48} className="text-red-500" />
              <h2 className="text-2xl font-bold">Internet has left the chat.</h2>
              <p>Even the internet doesn't want to deal with this.</p>
              <button onClick={home} className="rounded bg-blue-600 px-4 py-2 text-white">
                Return to nowhere
              </button>
            </motion.div>
          ) : page ? (
            <motion.div
              key={page.domain + historyIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-2xl"
            >
              <p className="mb-3 text-xs text-gray-400">{page.domain}</p>
              <h1 className="mb-4 text-3xl font-bold">{page.title}</h1>
              <p className="text-gray-600">{page.description}</p>

              <div className="mt-8 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-5">
                <p className="font-bold">Important information</p>
                <p className="mt-2 text-sm text-gray-600">
                  This website contains 0 useful information, 3 confused ducks,
                  and an unnecessary amount of CSS.
                </p>
              </div>

              <button onClick={makeWorse}
                className="mt-6 rounded bg-blue-600 px-4 py-2 text-sm font-bold text-white">
                Visit something even worse →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[330px] flex-col items-center justify-center text-center"
            >
              <Globe size={55} className="mb-4 text-blue-600" />
              <h1 className="text-4xl font-black tracking-tight">
                Useless<span className="text-blue-600">Search</span>
              </h1>
              <p className="mb-7 mt-2 text-sm text-gray-500">
                Finding things you never wanted to find.
              </p>

              <div className="flex w-full max-w-xl gap-2 rounded-full border border-gray-300 bg-white p-2 shadow-sm">
                <Search className="ml-3 mt-2 text-gray-400" size={20} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && search()}
                  placeholder="Search for something pointless..."
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                />
                <button onClick={search}
                  className="rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
                  Search
                </button>
              </div>

              <p className="mt-6 text-xs text-gray-400">Try searching:</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {suggestions.slice(0, 4).map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status bar */}
      <div className="flex justify-between border-t border-gray-300 bg-[#edf3fa] px-3 py-2 text-xs text-gray-500">
        <span>{loading ? "Searching..." : page ? `Viewing ${page.domain}` : "Ready to waste time."}</span>
        <span>100% Useless</span>
      </div>
    </div>
  );
}
