"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bot, CornerDownLeft, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "Summarize this quarter's churn drivers",
  "Draft a launch tweet for our new API",
  "Explain vector embeddings like I'm five",
];

const RESPONSES: { match: RegExp; text: string }[] = [
  {
    match: /churn|quarter|summar/i,
    text: "Analyzed 4,182 support tickets and 12 cohort reports. Top churn drivers this quarter: (1) onboarding drop-off at the API-key step — 31% of cancellations, (2) missing SSO on the Starter plan — 22%, (3) latency complaints from APAC before the Osaka region launched — 14%. Recommended fix: move key provisioning into the signup flow; projected churn reduction ≈ 2.1pts.",
  },
  {
    match: /tweet|launch|draft/i,
    text: "Here's a draft: \"Your AI stack just got 10× simpler. One API. Every frontier model. 11ms latency. Today we're launching Nexus-2 — the routing engine that picks the right model for every request, automatically. Free tier live now → nexus.ai\" — 278 characters, punchy verb-first hook, single CTA.",
  },
  {
    match: /embed|vector|five|explain/i,
    text: "Imagine every word is a toy, and you have a giant toy box. Toys that are alike — like a puppy and a dog — get placed close together on the same shelf. A vector embedding is just the shelf address for each toy. When a computer wants to find similar things, it doesn't read the words — it checks which addresses are nearby. That's how it knows 'puppy' and 'dog' are friends!",
  },
];

const FALLBACK =
  "Processed your request across 3 candidate models — nexus-2 won the route at 9ms. This is a simulated response, but the real API answers just as fast: streaming tokens, tool calls, and structured output included. Grab a free key and try this exact prompt yourself.";

function pickResponse(prompt: string) {
  return RESPONSES.find((r) => r.match.test(prompt))?.text ?? FALLBACK;
}

export default function InteractiveDemo() {
  const prefersReducedMotion = useReducedMotion();
  const [prompt, setPrompt] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "thinking" | "typing" | "done">(
    "idle"
  );
  const [output, setOutput] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const run = (text: string) => {
    if (!text.trim() || phase === "thinking" || phase === "typing") return;
    timers.current.forEach(clearTimeout);
    timers.current = [];

    const full = pickResponse(text);
    setSubmitted(text.trim());
    setPrompt("");
    setOutput("");
    setPhase("thinking");

    if (prefersReducedMotion) {
      setOutput(full);
      setPhase("done");
      return;
    }

    timers.current.push(
      setTimeout(() => {
        setPhase("typing");
        const words = full.split(" ");
        words.forEach((_, i) => {
          timers.current.push(
            setTimeout(() => {
              setOutput(words.slice(0, i + 1).join(" "));
              if (i === words.length - 1) setPhase("done");
            }, i * 28)
          );
        });
      }, 900)
    );
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(prompt);
  };

  const busy = phase === "thinking" || phase === "typing";

  return (
    <section id="demo" aria-label="Interactive demo" className="section-padding relative">
      <div
        className="absolute inset-0 bg-radial-bottom opacity-80"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">Try it live</p>
          <h2 className="heading-lg gradient-text mb-4">
            See the model think
          </h2>
          <p className="body-lg">
            Type a prompt — or pick one — and watch a simulated Nexus-2
            response stream in at production speed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-border glass-card glow-sm rounded-2xl p-5 sm:p-7"
        >
          {/* Conversation */}
          <div
            className="mb-5 min-h-44 space-y-4"
            aria-live="polite"
            aria-busy={busy}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-44 flex-col items-center justify-center gap-3 text-center"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/20 to-violet-500/10">
                    <Sparkles className="h-5 w-5 text-indigo-300" />
                  </span>
                  <p className="text-sm text-muted-foreground">
                    The response appears here — try a suggestion below.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={submitted}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* User message */}
                  <div className="flex items-start justify-end gap-3">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-indigo-500/25 to-violet-500/15 px-4 py-3 text-sm leading-relaxed text-foreground">
                      {submitted}
                    </div>
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05]">
                      <User className="h-3.5 w-3.5 text-muted" />
                    </span>
                  </div>

                  {/* AI message */}
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500">
                      <Bot className="h-3.5 w-3.5 text-white" />
                    </span>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-foreground/90">
                      {phase === "thinking" ? (
                        <span className="flex items-center gap-1.5 py-1" aria-label="Thinking">
                          {[0, 1, 2].map((d) => (
                            <motion.span
                              key={d}
                              className="h-1.5 w-1.5 rounded-full bg-indigo-300"
                              animate={{ opacity: [0.25, 1, 0.25] }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: d * 0.18,
                              }}
                            />
                          ))}
                        </span>
                      ) : (
                        <>
                          {output}
                          {phase === "typing" && (
                            <span className="animate-caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-indigo-300" />
                          )}
                        </>
                      )}
                      {phase === "done" && (
                        <div className="mt-2.5 flex items-center gap-2 border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-muted-foreground">
                          <span className="text-emerald-400">●</span>
                          nexus-2 · 9ms route · 1,204 tokens · $0.0004
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Suggestions */}
          <div className="mb-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => run(s)}
                disabled={busy}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs text-muted transition-all duration-200 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={onSubmit} className="relative">
            <label htmlFor="demo-prompt" className="sr-only">
              Enter a prompt
            </label>
            <input
              id="demo-prompt"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask Nexus-2 anything…"
              autoComplete="off"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-3.5 pl-4 pr-24 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-200 focus:border-indigo-400/50 focus:bg-white/[0.05] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !prompt.trim()}
              className={cn(
                "absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200",
                "bg-gradient-to-r from-indigo-500 to-violet-500 hover:shadow-[0_4px_20px_rgba(99,102,241,0.4)]",
                "disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              )}
            >
              Run
              <CornerDownLeft className="h-3 w-3" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
