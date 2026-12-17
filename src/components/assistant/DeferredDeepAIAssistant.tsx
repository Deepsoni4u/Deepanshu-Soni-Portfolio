"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

const DeepAIAssistant = dynamic(() => import("./DeepAIAssistant"), {
  ssr: false,
  loading: () => null,
});

/** A small launcher keeps the chat/animation bundle out of the initial page load. */
export default function DeferredDeepAIAssistant() {
  const [loaded, setLoaded] = useState(false);
  const [openOnLoad, setOpenOnLoad] = useState(false);

  return (
    <>
      {!loaded && (
        <button
          type="button"
          onClick={() => {
            setOpenOnLoad(true);
            setLoaded(true);
          }}
          aria-label="Open Deep AI assistant"
          className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-cyan-300/35 bg-[#071522]/95 px-4 py-3 text-sm font-bold text-white shadow-[0_0_32px_rgba(34,211,238,.22)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_0_42px_rgba(34,211,238,.32)] sm:bottom-7 sm:right-7"
        >
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-cyan-300/15 text-lg text-cyan-200">✦</span>
          <span>Ask Deep AI</span>
        </button>
      )}
      {loaded && <DeepAIAssistant autoOpen={openOnLoad} />}
    </>
  );
}
