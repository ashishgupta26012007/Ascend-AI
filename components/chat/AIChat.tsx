"use client";

import { useState, useTransition } from "react";
import { sendMessage } from "@/app/actions/chat";
import ChatMessage from "./ChatMessage";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Message = {
  role: "user" | "assistant";
  message: string;
};

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message:
        `# 👋 Welcome to Ascend AI

I'm your personal AI mentor.

I can help you with:

- Resume Review
- Coding
- Roadmaps
- Interview Prep
- Career Planning
- Productivity

Ask me anything 🚀`,
    },
  ]);

  const [input, setInput] = useState("");

  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

  async function handleSend() {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        message: userMessage,
      },
    ]);

    setInput("");

    startTransition(async () => {
      try {
        const reply = await sendMessage(userMessage);

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            message: reply,
          },
        ]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            message:
              err instanceof Error
                ? err.message
                : "Something went wrong.",
          },
        ]);
      }
    });
  }

  return (
    <div className="space-y-4">
        <div className="flex flex-wrap gap-2">

  {[
    "Create today's study plan",
    "Review my resume",
    "How should I learn React?",
    "Suggest my next goal",
  ].map((prompt) => (
    <button
      key={prompt}
      onClick={() => setInput(prompt)}
      className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs transition hover:bg-primary hover:text-primary-foreground"
    >
      {prompt}
    </button>
  ))}

</div>

      <div className="h-[500px] overflow-y-auto rounded-2xl border border-border bg-background/40 p-4 space-y-4">

        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            role={msg.role}
            message={msg.message}
          />
          
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-3">

        <input
          className="flex-1 rounded-2xl border border-border bg-background/60 px-4 py-3 outline-none transition focus:ring-2 focus:ring-primary"
          placeholder="Ask Ascend AI..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <Button
  className="rounded-2xl px-6"
  onClick={handleSend}
  disabled={isPending}
>
          {isPending ? "Thinking..." : "Send"}
        </Button>

      </div>

    </div>
  );
}