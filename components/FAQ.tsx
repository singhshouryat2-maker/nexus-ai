"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Which models can I use through NexusAI?",
    a: "Every major frontier model — Claude, GPT, Gemini, Llama, Mistral and more — plus 40+ open-weight models, all behind one API. New models are usually available within 24 hours of public release, and you can switch between them by changing a single string.",
  },
  {
    q: "How does intelligent routing actually work?",
    a: "Each request is scored in under a millisecond against your routing policy — cost ceiling, latency budget, quality threshold, and provider health. Nexus picks the best model that satisfies the policy and automatically fails over if a provider degrades mid-stream. You can also pin any request to a specific model when you need determinism.",
  },
  {
    q: "What happens to my data?",
    a: "Nothing is retained. Prompts and completions are processed in memory and discarded — we never train on your data, and zero-retention is contractual on every plan including Free. Enterprise plans add BYOK encryption and region pinning for data residency requirements.",
  },
  {
    q: "Can I bring my own provider API keys?",
    a: "Yes. On Pro and Enterprise you can attach your own OpenAI, Anthropic, or Google keys and Nexus will route through them at cost — you only pay for the routing and observability layer. This is popular with teams that have committed cloud spend.",
  },
  {
    q: "What does migration from a direct provider SDK look like?",
    a: "Typically under an hour. Our SDK mirrors the OpenAI-compatible schema, so most teams change an import and a base URL. A compatibility proxy is also available if you can't touch application code at all.",
  },
  {
    q: "Is there really a free tier?",
    a: "Really. 1M tokens per month, all open-weight models, two edge regions, and full API access — forever, no credit card. It exists because developers who prototype on Nexus tend to take it to production.",
  },
];

function FAQItem({
  faq,
  index,
  open,
  onToggle,
}: {
  faq: (typeof FAQS)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={cn(
        "overflow-hidden rounded-xl border transition-colors duration-300",
        open
          ? "border-indigo-400/25 bg-indigo-500/[0.04]"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-panel-${index}`}
        id={`faq-button-${index}`}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-[15px] font-medium text-foreground sm:text-base">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
            open
              ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-300"
              : "border-white/[0.1] text-muted-foreground"
          )}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-button-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="body-md px-6 pb-6">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently asked questions" className="section-padding relative">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">FAQ</p>
          <h2 className="heading-lg gradient-text mb-4">
            Questions, answered
          </h2>
          <p className="body-lg">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a
              href="#"
              className="text-indigo-300 underline decoration-indigo-400/40 underline-offset-4 transition-colors duration-200 hover:text-indigo-200"
            >
              Talk to an engineer
            </a>{" "}
            — not a bot.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.q}
              faq={faq}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
