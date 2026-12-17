"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Bot } from "lucide-react";

const DeepAIAssistant = dynamic(() => import("@/components/assistant/DeepAIAssistant"), {
  ssr: false,
  loading: () => null,
});

/** Loads the full chat UI only when a visitor chooses to open it. */
export default function AssistantLauncher() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadFromPortfolioCta = () => setLoaded(true);
    window.addEventListener("deep-ai:open", loadFromPortfolioCta);
    return () => window.removeEventListener("deep-ai:open", loadFromPortfolioCta);
  }, []);

  if (loaded) return <DeepAIAssistant initialOpen />;

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label="Open Deep AI assistant"
      className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-cyan-300/35 bg-[#071522]/95 px-4 py-3 text-sm font-bold text-white shadow-[0_0_32px_rgba(34,211,238,.22)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_0_42px_rgba(34,211,238,.32)] sm:bottom-7 sm:right-7"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-cyan-300/15 text-cyan-200">
        <Bot className="h-5 w-5" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#071522] bg-emerald-400" />
      </span>
      <span>Ask Deep AI</span>
    </button>
  );
}
