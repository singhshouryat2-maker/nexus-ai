"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { KeyRound, Code2, Rocket, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

/* Tiny syntax-highlight primitives for the terminal blocks */
const kw = "text-violet-400";
const str = "text-emerald-300";
const fn = "text-sky-300";
const cm = "text-white/30";
const pn = "text-amber-200/90";
const pl = "text-foreground/85";

type Step = {
  icon: typeof Code2;
  step: string;
  title: string;
  description: string;
  file: string;
  code: ReactNode;
};

const STEPS: Step[] = [
  {
    icon: KeyRound,
    step: "01",
    title: "Grab your API key",
    description:
      "Sign up and get an API key instantly — along with 1M free tokens to experiment with. No credit card, no sales call.",
    file: "terminal",
    code: (
      <>
        <span className={cm}>$ </span>
        <span className={fn}>npm</span>
        <span className={pl}> install </span>
        <span className={str}>@nexusai/sdk</span>
        {"\n\n"}
        <span className={cm}>$ </span>
        <span className={fn}>nexus</span>
        <span className={pl}> auth login</span>
        {"\n"}
        <span className={str}>✓</span>
        <span className={pl}> Authenticated as </span>
        <span className={pn}>you@company.com</span>
        {"\n"}
        <span className={str}>✓</span>
        <span className={pl}> API key written to </span>
        <span className={pn}>.env.local</span>
      </>
    ),
  },
  {
    icon: Code2,
    step: "02",
    title: "Make your first call",
    description:
      "One SDK, every frontier model. Swap providers by changing a string — streaming, tools, and retries handled for you.",
    file: "app/api/chat/route.ts",
    code: (
      <>
        <span className={kw}>import</span>
        <span className={pl}> {"{ Nexus }"} </span>
        <span className={kw}>from</span>
        <span className={str}> &quot;@nexusai/sdk&quot;</span>
        {"\n\n"}
        <span className={kw}>const</span>
        <span className={pl}> nexus = </span>
        <span className={kw}>new</span>
        <span className={fn}> Nexus</span>
        <span className={pl}>()</span>
        {"\n\n"}
        <span className={kw}>const</span>
        <span className={pl}> reply = </span>
        <span className={kw}>await</span>
        <span className={pl}> nexus.chat.</span>
        <span className={fn}>create</span>
        <span className={pl}>({"{"}</span>
        {"\n  "}
        <span className={pn}>model</span>
        <span className={pl}>: </span>
        <span className={str}>&quot;nexus-2&quot;</span>
        <span className={pl}>,</span>
        {"\n  "}
        <span className={pn}>stream</span>
        <span className={pl}>: </span>
        <span className={kw}>true</span>
        <span className={pl}>,</span>
        {"\n  "}
        <span className={pn}>messages</span>
        <span className={pl}>: [{"{ "}</span>
        <span className={pn}>role</span>
        <span className={pl}>: </span>
        <span className={str}>&quot;user&quot;</span>
        <span className={pl}>, </span>
        <span className={pn}>content</span>
        <span className={pl}>: prompt {"}"}],</span>
        {"\n"}
        <span className={pl}>{"}"})</span>
      </>
    ),
  },
  {
    icon: Rocket,
    step: "03",
    title: "Deploy to the edge",
    description:
      "Push your workflow live with a single command. We provision routing, caching, and failover across 50+ regions automatically.",
    file: "terminal",
    code: (
      <>
        <span className={cm}>$ </span>
        <span className={fn}>nexus</span>
        <span className={pl}> deploy --prod</span>
        {"\n\n"}
        <span className={pl}>▲ Building workflow </span>
        <span className={pn}>chat-v2</span>
        <span className={pl}>…</span>
        {"\n"}
        <span className={str}>✓</span>
        <span className={pl}> Deployed to </span>
        <span className={pn}>52 regions</span>
        <span className={pl}> in </span>
        <span className={pn}>3.2s</span>
        {"\n"}
        <span className={str}>✓</span>
        <span className={pl}> https://api.nexus.ai/v1/chat-v2</span>
      </>
    ),
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Watch it scale",
    description:
      "Token-level traces, per-feature cost attribution, and drift alerts stream into your dashboard in real time — from request one.",
    file: "metrics.log",
    code: (
      <>
        <span className={cm}>[12:04:01] </span>
        <span className={str}>200</span>
        <span className={pl}> chat-v2 </span>
        <span className={pn}>9ms</span>
        <span className={pl}> · 412 tok · $0.0003</span>
        {"\n"}
        <span className={cm}>[12:04:01] </span>
        <span className={str}>200</span>
        <span className={pl}> chat-v2 </span>
        <span className={pn}>11ms</span>
        <span className={pl}> · 218 tok · $0.0002</span>
        {"\n"}
        <span className={cm}>[12:04:02] </span>
        <span className={str}>200</span>
        <span className={pl}> chat-v2 </span>
        <span className={pn}>8ms</span>
        <span className={pl}> · 596 tok · $0.0004</span>
        {"\n"}
        <span className={cm}>─────────────────────────────</span>
        {"\n"}
        <span className={pl}>p99 </span>
        <span className={str}>11.4ms</span>
        <span className={pl}> · uptime </span>
        <span className={str}>100%</span>
      </>
    ),
  },
];

function TerminalBlock({ step }: { step: Step }) {
  return (
    <div className="gradient-border glass-card overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[11px] text-muted-foreground">
          {step.file}
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <code>{step.code}</code>
      </pre>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-label="How it works"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">How it works</p>
          <h2 className="heading-lg gradient-text mb-4">
            From zero to production in minutes
          </h2>
          <p className="body-lg">
            Four steps. No infrastructure. No YAML archaeology. Just an API
            that feels like it was designed this decade.
          </p>
        </motion.div>

        <div className="space-y-20 lg:space-y-28">
          {STEPS.map((step, i) => {
            const reversed = i % 2 === 1;
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className={cn(
                  "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                  reversed && "lg:[direction:rtl]"
                )}
              >
                <motion.div
                  initial={{ opacity: 0, x: reversed ? 32 : -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:[direction:ltr]"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="gradient-text-accent font-mono text-sm font-bold tracking-widest">
                      {step.step}
                    </span>
                    <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-indigo-400/40 to-transparent" />
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/20 to-violet-500/10">
                      <Icon className="h-4.5 w-4.5 text-indigo-300" strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="heading-md mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="body-md max-w-md">{step.description}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 32, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:[direction:ltr]"
                >
                  <TerminalBlock step={step} />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
