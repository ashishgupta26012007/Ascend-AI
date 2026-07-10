"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import AIChat from "./AIChat";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <div className="absolute bottom-28 right-8 pointer-events-auto h-[620px] w-[420px] max-w-[calc(100vw-32px)] overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
            <AIChat />
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-8 right-8 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-2xl transition hover:scale-110"
      >
        {open ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </>
  );
}