"use client";

import React, { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot, X, Send, Sparkles, Mic, Volume2, VolumeX, MessageCircle,
  BriefcaseBusiness, Code2, IndianRupee, ArrowUpRight, LoaderCircle,
} from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  { label: "Deepanshu ke skills?", icon: Code2, prompt: "What skills and technologies does Deepanshu work with?" },
  { label: "Projects dekhao", icon: BriefcaseBusiness, prompt: "Show me some of Deepanshu's portfolio projects." },
  { label: "Website pricing", icon: IndianRupee, prompt: "What are the website development packages and prices?" },
];

export default function DeepAIAssistant({ autoOpen = false }: { autoOpen?: boolean }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [listening, setListening] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoOpen) setOpen(true);
  }, [autoOpen]);

  useEffect(() => {
    const openAssistant = () => setOpen(true);
    window.addEventListener("deep-ai:open", openAssistant);
    return () => window.removeEventListener("deep-ai:open", openAssistant);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 180);
  }, [open]);

  const speak = (text: string) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1.12;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (raw: string) => {
    const content = raw.trim();
    if (!content || loading) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
      const answer = String(data.reply || "Sorry, I couldn't prepare an answer. Please try again.");
      setMessages((current) => [...current, { role: "assistant", content: answer }]);
      speak(answer);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages((current) => [...current, { role: "assistant", content: message }]);
    } finally {
      setLoading(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const startVoiceInput = () => {
    type SpeechRecognitionLike = {
      lang: string; interimResults: boolean; maxAlternatives: number;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onend: (() => void) | null; onerror: (() => void) | null; start: () => void;
    };
    const speechWindow = window as Window & {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setMessages((current) => [...current, { role: "assistant", content: "Voice typing isn't supported in this browser. You can type your question instead." }]);
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => setInput(event.results[0][0].transcript);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Deep AI assistant"
        className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-cyan-300/35 bg-[#071522]/95 px-4 py-3 text-sm font-bold text-white shadow-[0_0_32px_rgba(34,211,238,.22)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_0_42px_rgba(34,211,238,.32)] sm:bottom-7 sm:right-7"
      >
        <span className="relative grid h-8 w-8 place-items-center rounded-full bg-cyan-300/15 text-cyan-200">
          <Bot className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#071522] bg-emerald-400" />
        </span>
        <span>Ask Deep AI</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close assistant backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[79] cursor-default bg-black/35 backdrop-blur-[2px]"
            />
            <motion.section
              role="dialog" aria-modal="true" aria-label="Deep AI portfolio assistant"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="fixed bottom-4 right-3 z-[80] flex h-[min(690px,calc(100dvh-32px))] w-[min(420px,calc(100vw-24px))] flex-col overflow-hidden rounded-[26px] border border-cyan-300/20 bg-[#080e19] shadow-[0_24px_100px_rgba(0,0,0,.65),0_0_45px_rgba(34,211,238,.12)] sm:bottom-6 sm:right-6"
            >
              <header className="relative flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[#0b2635] via-[#11172a] to-[#17122d] px-4 py-4">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-200/30 bg-cyan-300/10 text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.15)]">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-[family-name:var(--font-jakarta)] text-base font-extrabold text-white">Deep AI</h2>
                    <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300">Online</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-400">Deepanshu&apos;s portfolio assistant</p>
                </div>
                <button type="button" onClick={() => setVoiceEnabled((value) => !value)} aria-label={voiceEnabled ? "Turn voice replies off" : "Turn voice replies on"} className={`mr-1 grid h-9 w-9 place-items-center rounded-xl border transition ${voiceEnabled ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-200" : "border-white/10 text-slate-400 hover:text-white"}`}>
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close Deep AI" className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </header>

              <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4 [scrollbar-width:thin] [scrollbar-color:rgba(34,211,238,.25)_transparent]">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><Sparkles className="h-4 w-4" /></div>
                  <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-cyan-300/15 bg-[#101c2b] px-3.5 py-3 text-[13px] leading-relaxed text-slate-200">
                    Hey! 👋 I&apos;m Deep AI. Ask me about Deepanshu&apos;s skills, projects, services, or website packages. Hindi or English — both are welcome.
                  </div>
                </div>

                {messages.length === 0 && (
                  <div className="ml-10 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Try asking</p>
                    {SUGGESTIONS.map(({ label, icon: Icon, prompt }) => (
                      <button key={label} type="button" onClick={() => void sendMessage(prompt)} className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[.025] px-3 py-2.5 text-left text-xs font-medium text-slate-300 transition hover:border-cyan-300/30 hover:bg-cyan-300/[.06] hover:text-white">
                        <Icon className="h-3.5 w-3.5 text-cyan-300" /> {label} <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-slate-500" />
                      </button>
                    ))}
                  </div>
                )}

                {messages.map((message, index) => (
                  <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "items-start gap-2.5"}`}>
                    {message.role === "assistant" && <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><Bot className="h-4 w-4" /></div>}
                    <div className={`max-w-[84%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed ${message.role === "user" ? "rounded-tr-md bg-gradient-to-br from-cyan-400 to-sky-500 font-medium text-slate-950" : "rounded-tl-md border border-white/10 bg-[#101c2b] text-slate-200"}`}>
                      {message.content}
                    </div>
                  </div>
                ))}

                {loading && <div className="flex items-center gap-2.5"><div className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><Bot className="h-4 w-4" /></div><div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-white/10 bg-[#101c2b] px-3.5 py-3 text-xs text-slate-400"><LoaderCircle className="h-3.5 w-3.5 animate-spin text-cyan-300" /> Deep AI is thinking…</div></div>}
              </div>

              <form onSubmit={submit} className="border-t border-white/10 bg-[#0a111e] p-3.5">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0e1928] p-1.5 pl-3 transition focus-within:border-cyan-300/40 focus-within:shadow-[0_0_0_3px_rgba(34,211,238,.07)]">
                  <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} maxLength={1200} placeholder="Ask Deep AI anything…" aria-label="Message Deep AI" className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-white outline-none placeholder:text-slate-500" />
                  <button type="button" onClick={startVoiceInput} aria-label="Use voice typing" className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition ${listening ? "bg-rose-400/15 text-rose-300" : "text-slate-400 hover:bg-white/5 hover:text-cyan-200"}`}><Mic className={`h-4 w-4 ${listening ? "animate-pulse" : ""}`} /></button>
                  <button type="submit" disabled={!input.trim() || loading} aria-label="Send message" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-sky-500 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35"><Send className="h-4 w-4" /></button>
                </div>
                <div className="mt-2 flex items-center justify-between px-1 text-[9px] text-slate-600"><span>AI can make mistakes. Confirm project details before booking.</span><span>{input.length}/1200</span></div>
              </form>
            </motion.section>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
