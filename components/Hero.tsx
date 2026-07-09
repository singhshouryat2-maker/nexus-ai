"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Play, Sparkles, Activity, Zap, Globe } from "lucide-react";
import { BRANDS } from "@/components/BrandLogos";

const LINE_PATH =
  "M0 88 C 30 82, 45 60, 70 62 S 110 78, 135 64 S 175 30, 200 38 S 240 54, 265 40 S 305 10, 330 18 S 370 34, 400 22";
const AREA_PATH = `${LINE_PATH} L 400 110 L 0 110 Z`;

const BARS = [42, 68, 55, 80, 62, 92, 74, 100, 85, 70, 95, 88];

function DashboardPreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="gradient-border glass-card relative rounded-2xl p-1.5 shadow-[0_24px_80px_-24px_rgba(99,102,241,0.25)]">
      <div className="rounded-xl border border-white/[0.05] bg-[#0a0a10]/90 p-4 sm:p-6">
        {/* Window chrome */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping-slow absolute inset-0 rounded-full bg-emerald-400" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-medium text-emerald-300">
              Live · production
            </span>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          {[
            { icon: Activity, label: "Requests", value: "2.4M", delta: "+12.5%" },
            { icon: Zap, label: "Avg latency", value: "11ms", delta: "-8.1%" },
            { icon: Globe, label: "Regions", value: "52", delta: "+4" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.12, duration: 0.5 }}
              className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 text-left"
            >
              <div className="mb-1.5 flex items-center gap-1.5 text-muted-foreground">
                <stat.icon className="h-3 w-3" />
                <span className="text-[10px] font-medium uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground sm:text-xl">
                  {stat.value}
                </span>
                <span className="text-[10px] font-medium text-emerald-400">
                  {stat.delta}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-5">
          {/* Line chart */}
          <div className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-4 sm:col-span-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted">
                Inference throughput
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                24h
              </span>
            </div>
            <svg
              viewBox="0 0 400 110"
              className="h-24 w-full sm:h-28"
              role="img"
              aria-label="Line chart showing inference throughput rising over 24 hours"
            >
              <defs>
                <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              {[22, 44, 66, 88].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="400"
                  y2={y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              ))}
              <motion.path
                d={AREA_PATH}
                fill="url(#hero-area)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
              />
              <motion.path
                d={LINE_PATH}
                fill="none"
                stroke="url(#hero-line)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 1.6, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                cx="400"
                cy="22"
                fill="#a78bfa"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.7, duration: 0.3 }}
              />
            </svg>
          </div>

          {/* Bar chart */}
          <div className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-4 sm:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted">
                Tokens / region
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                live
              </span>
            </div>
            <div
              className="flex h-24 items-end gap-1.5 sm:h-28"
              role="img"
              aria-label="Bar chart of token volume by region"
            >
              {BARS.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-[3px] bg-gradient-to-t from-indigo-500/40 to-violet-400/70"
                  initial={{ height: prefersReducedMotion ? `${h}%` : "4%" }}
                  animate={{ height: `${h}%` }}
                  transition={{
                    delay: 1.4 + i * 0.06,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="Hero"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-radial-hero" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050507] to-transparent"
        aria-hidden="true"
      />

      {/* Floating orbs */}
      {!prefersReducedMotion && (
        <motion.div style={{ y: orbY }} className="absolute inset-0" aria-hidden="true">
          <motion.div
            className="absolute left-[12%] top-[18%] h-[480px] w-[480px] rounded-full bg-indigo-600/[0.09] blur-[120px]"
            animate={{ x: [0, 50, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.95, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[22%] right-[10%] h-[420px] w-[420px] rounded-full bg-violet-600/[0.07] blur-[110px]"
            animate={{ x: [0, -40, 30, 0], y: [0, 30, -50, 0], scale: [1, 0.9, 1.1, 1] }}
            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-[45%] top-[55%] h-[300px] w-[300px] rounded-full bg-fuchsia-600/[0.05] blur-[100px]"
            animate={{ x: [0, 30, -50, 0], y: [0, -30, 40, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 text-center lg:px-8">
        <motion.div style={{ opacity: fade }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 backdrop-blur-sm transition-colors duration-300 hover:border-indigo-400/30"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
            <span className="text-[13px] font-medium text-muted">
              Announcing Nexus-2 — our fastest model yet
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="heading-xl mx-auto max-w-4xl"
          >
            <span className="gradient-text">Ship AI products</span>
            <br />
            <span className="gradient-text-accent animate-gradient glow-text">
              at the speed of thought
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="body-lg mx-auto mt-6 max-w-2xl"
          >
            NexusAI gives your team one API for every frontier model — with
            sub-12ms routing, automatic failover, and observability built in.
            From prototype to planet-scale, without touching infrastructure.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href="#pricing" className="btn-primary w-full sm:w-auto">
              <span>Start building free</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#demo" className="btn-secondary w-full sm:w-auto">
              <Play className="h-4 w-4" />
              <span>See it in action</span>
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-4 text-[13px] text-muted-foreground"
          >
            No credit card required · 1M free tokens · Cancel anytime
          </motion.p>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          style={{ y: prefersReducedMotion ? 0 : previewY }}
          initial={{ opacity: 0, y: 48, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 max-w-4xl"
        >
          <DashboardPreview />
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="mt-16"
        >
          <p className="eyebrow mb-6 text-muted-foreground">
            Trusted by teams at
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {BRANDS.slice(0, 5).map((brand) => (
              <li
                key={brand.name}
                className="text-muted-foreground/70 transition-colors duration-300 hover:text-foreground"
              >
                {brand.logo}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
