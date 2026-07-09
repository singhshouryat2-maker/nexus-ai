"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  BrainCircuit,
  Zap,
  ShieldCheck,
  Workflow,
  Globe,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Feature = {
  icon: typeof Zap;
  title: string;
  description: string;
  className: string;
  visual?: ReactNode;
};

/* Animated mini-visuals (pure CSS/SVG, no images) */

function RoutingVisual() {
  return (
    <svg
      viewBox="0 0 320 120"
      className="mt-6 h-28 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="feat-route" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {[
        "M20 60 C 90 60, 90 20, 160 20 S 230 20, 300 20",
        "M20 60 C 90 60, 90 60, 160 60 S 230 60, 300 60",
        "M20 60 C 90 60, 90 100, 160 100 S 230 100, 300 100",
      ].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <motion.path
            d={d}
            fill="none"
            stroke="url(#feat-route)"
            strokeWidth="1.5"
            strokeDasharray="10 260"
            initial={{ strokeDashoffset: 270 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.7,
            }}
          />
        </g>
      ))}
      <circle cx="20" cy="60" r="5" fill="#818cf8" />
      {[20, 60, 100].map((cy) => (
        <g key={cy}>
          <rect
            x="292"
            y={cy - 8}
            width="16"
            height="16"
            rx="4"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.12)"
          />
        </g>
      ))}
    </svg>
  );
}

function LatencyVisual() {
  return (
    <div className="mt-6 space-y-2.5" aria-hidden="true">
      {[
        { label: "us-east", w: "26%", ms: "9ms" },
        { label: "eu-west", w: "34%", ms: "11ms" },
        { label: "ap-south", w: "42%", ms: "14ms" },
      ].map((row, i) => (
        <div key={row.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 font-mono text-[10px] text-muted-foreground">
            {row.label}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400"
              initial={{ width: 0 }}
              whileInView={{ width: row.w }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="w-10 shrink-0 text-right font-mono text-[10px] text-emerald-400">
            {row.ms}
          </span>
        </div>
      ))}
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="mt-6 flex items-center gap-2" aria-hidden="true">
      {["SOC 2", "GDPR", "HIPAA", "ISO 27001"].map((badge, i) => (
        <motion.span
          key={badge}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-muted"
        >
          {badge}
        </motion.span>
      ))}
    </div>
  );
}

const FEATURES: Feature[] = [
  {
    icon: BrainCircuit,
    title: "Intelligent model routing",
    description:
      "Every request is scored and routed to the best model for the job — balancing cost, quality, and latency in real time, with automatic failover when a provider degrades.",
    className: "md:col-span-2 md:row-span-2",
    visual: <RoutingVisual />,
  },
  {
    icon: Zap,
    title: "Sub-12ms edge inference",
    description:
      "Requests hit the nearest of 50+ edge regions. Speculative decoding and smart caching keep p99 under 12 milliseconds.",
    className: "",
    visual: <LatencyVisual />,
  },
  {
    icon: Workflow,
    title: "Composable pipelines",
    description:
      "Chain models, tools, and guardrails into versioned workflows with a single declarative config.",
    className: "",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade security",
    description:
      "Zero-retention inference, BYOK encryption, and region pinning. Compliance isn't an add-on — it's the default.",
    className: "",
    visual: <SecurityVisual />,
  },
  {
    icon: Globe,
    title: "Global by default",
    description:
      "Deploy once, serve everywhere. Traffic is anycast-routed across every continent with zero config.",
    className: "",
  },
  {
    icon: BarChart3,
    title: "Observability built in",
    description:
      "Token-level tracing, cost attribution per feature, and drift alerts — streamed to your dashboard the moment they happen.",
    className: "md:col-span-2",
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(129, 140, 248, 0.1), transparent 70%)`;

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/[0.12] sm:p-8",
        feature.className
      )}
    >
      {/* Mouse-follow spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Icon className="h-5 w-5 text-indigo-300" strokeWidth={1.8} />
        </div>
        <h3 className="heading-md mb-2.5 text-foreground">{feature.title}</h3>
        <p className="body-md max-w-md">{feature.description}</p>
        {feature.visual}
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" aria-label="Features" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">Platform</p>
          <h2 className="heading-lg gradient-text mb-4">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="body-lg">
            A complete AI infrastructure layer that disappears into your stack —
            so your team ships features, not plumbing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:[grid-auto-rows:minmax(0,auto)]">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
