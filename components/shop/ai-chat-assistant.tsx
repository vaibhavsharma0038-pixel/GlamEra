"use client";

import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function AIChatAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 w-[min(360px,calc(100vw-40px))] rounded-2xl border bg-cream p-4 shadow-glow dark:bg-primary"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-serif text-2xl">GlamEra AI</p>
              <p className="text-xs text-primary/58 dark:text-cream/58">
                Style guidance, gifting, sizing, care
              </p>
            </div>
            <button aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 text-sm">
            <p className="rounded-lg bg-primary p-3 text-cream">
              Tell me your occasion and I will suggest pieces under your budget.
            </p>
            <p className="rounded-lg bg-pearl p-3 dark:bg-cream/10">
              Try: “Minimal office jewellery under ₹2000”.
            </p>
          </div>
          <label className="mt-4 flex h-11 items-center gap-2 rounded-full border px-4">
            <input
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              placeholder="Ask GlamEra AI..."
            />
            <Send className="h-4 w-4 text-accent" />
          </label>
        </motion.div>
      ) : null}
      <Button
        variant="gold"
        size="icon"
        className="h-14 w-14"
        aria-label="Open AI chat"
        onClick={() => setOpen((value) => !value)}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </div>
  );
}
