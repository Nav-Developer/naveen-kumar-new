"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";
import ChatMessage, { Message, TypingIndicator } from "./ChatMessage";

const QUICK = ["Skills", "Experience", "Projects", "Contact"];

function getSessionId() {
  let id = localStorage.getItem("chat-session");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("chat-session", id);
  }
  return id;
}

async function getReply(input: string): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input, sessionId: getSessionId() }),
  });
  const data = await res.json();
  return data.reply;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      text: "Hi, I'm Naveen's assistant 🤖 How can I help?",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const send = async (text: string) => {
    const msg = text.trim();
    if (!msg || typing) return;

    setMessages((m) => [
      ...m,
      { id: idRef.current++, role: "user", text: msg },
    ]);
    setInput("");
    setTyping(true);

    try {
      const reply = await getReply(msg);
      setMessages((m) => [
        ...m,
        { id: idRef.current++, role: "bot", text: reply },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: idRef.current++,
          role: "bot",
          text: "Something went wrong. Try again.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] md:bottom-8 md:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-16 right-0 flex h-[480px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--card-shadow)]"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-sm font-bold text-fg">
                  Ask Naveen&apos;s bot
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="text-muted transition hover:text-fg"
              >
                ✕
              </button>
            </div>

            {/* messages */}
            <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
              {messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
              {typing && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>

            {/* quick replies */}
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {QUICK.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted transition hover:text-fg hover:border-fg"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* input */}
            <div className="flex items-center gap-2 border-t border-line p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Type a message..."
                className="flex-1 rounded-full border border-line bg-surface-2 px-4 py-2 text-sm text-fg outline-none placeholder:text-muted focus:border-fg"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || typing}
                className="rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition disabled:opacity-40"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* toggle button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle chat"
        className="glow-electric flex h-14 w-14 items-center justify-center rounded-full bg-fg text-2xl text-bg"
      >
        {open ? "✕" : "💬"}
      </motion.button>
    </div>
  );
}
