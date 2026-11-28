"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { ChatbotWidget } from "nk-chatbot";
import "nk-chatbot/style.css";
import assets from "@/assets";

const QUICK = ["Skills", "Experience", "Projects", "Contact"];

const COLORS = [
  // window and header
  "[&_.cc-window]:!border-line [&_.cc-window]:!bg-surface [&_.cc-window]:!shadow-[var(--card-shadow)]",
  "[&_.cc-header]:!border-line [&_.cc-header]:!bg-surface [&_.cc-header]:!text-fg",
  // bot and user messages
  "[&_.cc-msg--bot_.cc-bubble]:!border [&_.cc-msg--bot_.cc-bubble]:!border-solid [&_.cc-msg--bot_.cc-bubble]:!border-line",
  "[&_.cc-msg--bot_.cc-bubble]:!bg-surface-2 [&_.cc-msg--bot_.cc-bubble]:!text-fg",
  "[&_.cc-msg--user_.cc-bubble]:!bg-fg [&_.cc-msg--user_.cc-bubble]:!text-bg",
  "[&_.cc-typing_span]:!bg-fg",
  // quick buttons
  "[&_.cc-chip]:!border-line [&_.cc-chip]:!bg-surface-2 [&_.cc-chip]:!text-muted",
  "[&_.cc-chip:hover]:!border-fg [&_.cc-chip:hover]:!text-fg",
  // input and send button
  "[&_.cc-input]:!border-line",
  "[&_.cc-input_input]:!border-line [&_.cc-input_input]:!bg-surface-2 [&_.cc-input_input]:!text-fg",
  "[&_.cc-input_input:focus]:!border-fg [&_.cc-input_input::placeholder]:!text-muted",
  "[&_.cc-input_button]:!bg-fg [&_.cc-input_button]:!text-bg",
  // round chat button
  "[&_.cc-button]:!bg-fg [&_.cc-button]:!text-bg",
].join(" ");

const noop = () => () => {};

function getSessionId() {
  let id = localStorage.getItem("chat-session");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("chat-session", id);
  }
  return id;
}

async function getReply(
  message: string,
  _history: unknown,
  signal: AbortSignal,
): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId: getSessionId() }),
    signal,
  });
  const data = await res.json();
  return data.reply;
}

export default function Chatbot() {
  const isBrowser = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  if (!isBrowser) return null;

  return (
    <ChatbotWidget
      title="Ask Naveen's bot"
      welcomeMessage="Hi, I'm Naveen's assistant 🤖 How can I help?"
      placeholder="Type a message..."
      quickReplies={QUICK}
      onSend={getReply}
      fallbackMessage="Something went wrong. Try again."
      className={COLORS}
      buttonClassName="glow-electric [&_img]:!scale-[1.4]"
      position="bottom-right"
      offset={24}
      buttonSize={70}
      buttonIcon={assets.icon.chatbot.src}
      buttonCloseIcon={<span style={{ fontSize: 22 }}>✕</span>}
      windowWidth={380}
      windowHeight={480}
      style={{ "--cc-z": 100, fontFamily: "inherit" } as CSSProperties}
      movable={true}
    />
  );
}
