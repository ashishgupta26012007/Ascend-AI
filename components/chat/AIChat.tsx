"use client";

import { useState, useTransition } from "react";
import { sendMessage } from "@/app/actions/chat";
import ChatMessage from "./ChatMessage";
import { Button } from "@/components/ui/button";

type Message = {
  role: "user" | "assistant";
  message: string;
};

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message:
        "👋 Hello! I'm your Ascend AI Assistant.\n\nAsk me anything about coding, resume, roadmap, productivity or career.",
    },
  ]);

  const [input, setInput] = useState("");

  const [isPending, startTransition] = useTransition();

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

      <div className="h-[500px] overflow-y-auto rounded-xl border p-4 space-y-4">

        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            role={msg.role}
            message={msg.message}
          />
        ))}

      </div>

      <div className="flex gap-3">

        <input
          className="flex-1 rounded-xl border px-4 py-3"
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
          onClick={handleSend}
          disabled={isPending}
        >
          {isPending ? "..." : "Send"}
        </Button>

      </div>

    </div>
  );
}