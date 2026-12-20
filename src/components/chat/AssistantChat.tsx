"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { api } from "@/lib/api";
import { Spinner } from "@/components/ui/primitives";

type Msg = { role: "user" | "assistant"; content: string };

export function AssistantChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm Bechedaw Assistant. Tell me what you're looking for (product, budget, location, condition) and I'll help you find matching listings." },
  ]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await api.post("/ai/chat", { message: text, history: messages.slice(-8) });
      const reply = res.data?.data?.reply || "Sorry, I couldn't generate a response.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (err: any) {
      setMessages((m) => [...m, { role: "assistant", content: err?.response?.data?.message || "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[480px] w-[340px] sm:w-[380px] flex-col overflow-hidden rounded-2xl border border-[#ddd7cd] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-brand-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15"><Bot className="h-4 w-4" /></div>
              <div>
                <p className="text-sm font-semibold">Bechedaw Assistant</p>
                <p className="text-[11px] text-brand-100">AI shopping help</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded p-1 hover:bg-white/10"><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 bg-[#faf8f5]">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800"><Bot className="h-3.5 w-3.5" /></div>}
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 whitespace-pre-wrap ${m.role === "user" ? "bg-brand-700 text-white rounded-br-md" : "bg-white border border-[#e8e3db] text-ink rounded-bl-md"}`}>
                  {m.content}
                </div>
                {m.role === "user" && <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e9e4dc] text-[#55656f]"><User className="h-3.5 w-3.5" /></div>}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2"><div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-brand-800"><Bot className="h-3.5 w-3.5" /></div><div className="rounded-2xl rounded-bl-md border border-[#e8e3db] bg-white px-4 py-3"><Spinner /></div></div>
            )}
          </div>
          <div className="border-t border-[#e8e3db] p-3 bg-white">
            <div className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask about products..." className="input py-2" />
              <button onClick={send} disabled={loading} className="btn-primary px-3"><Send className="h-4 w-4" /></button>
            </div>
            <p className="mt-2 text-[10px] text-[#7a8791]">Recommendations are based on real listings. AI may make mistakes.</p>
          </div>
        </div>
      )}
      <button onClick={() => setOpen((v) => !v)} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg hover:bg-brand-800 transition-colors" aria-label="Open Bechedaw Assistant">
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
