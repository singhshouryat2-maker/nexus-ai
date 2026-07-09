"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";

type Stat = {
  value: number;
  format: (n: number) => string;
  label: string;
  prefix?: string;
};

const STATS: Stat[] = [
  {
    value: 10,
    format: (n) => `${Math.round(n)}M+`,
    label: "Requests served daily",
  },
  {
    value: 99.99,
    format: (n) => `${n.toFixed(2)}%`,
    label: "Uptime SLA",
  },
  {
    value: 12,
    format: (n) => `${Math.round(n)}ms`,
    prefix: "<",
    label: "p99 latency",
  },
  {
    value: 50,
    format: (n) => `${Math.round(n)}+`,
    label: "Edge regions worldwide",
  },
];

function Counter({ stat, delay }: { stat: Stat; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(stat.format(0));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: prefersReducedMotion ? 0 : 1.8,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(stat.format(v)),
    });
    return () => controls.stop();
  }, [inView, prefersReducedMotion, stat, delay]);

  return (
    <span
      ref={ref}
      className="font-mono text-4xl font-bold tabular-nums tracking-tight sm:text-5xl"
    >
      {stat.prefix && (
        <span className="gradient-text-accent">{stat.prefix}</span>
      )}
      <span className="gradient-text">{display}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="Platform statistics" className="section-padding-sm relative">
      <div
        className="absolute inset-0 bg-radial-bottom opacity-60"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <Counter stat={stat} delay={i * 0.15} />
              <span className="text-sm text-muted">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
