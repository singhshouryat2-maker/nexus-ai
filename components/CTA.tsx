"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, LockKeyhole, BadgeCheck, Server } from "lucide-react";

/* Deterministic pseudo-random particles — stable across server/client render */
const PARTICLES = Array.from({ length: 22 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const rand = (offset: number) => ((seed * (offset + 1)) % 1000) / 1000;
  return {
    left: `${6 + rand(1) * 88}%`,
    top: `${10 + rand(2) * 80}%`,
    size: 1.5 + rand(3) * 2.5,
    duration: 4 + rand(4) * 6,
    delay: rand(5) * 5,
    drift: 12 + rand(6) * 28,
  };
});

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "SOC 2 Type II" },
  { icon: LockKeyhole, label: "GDPR compliant" },
  { icon: BadgeCheck, label: "99.99% uptime SLA" },
  { icon: Server, label: "Zero data retention" },
];

export default function CTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Get started" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-indigo-400/20 px-6 py-16 text-center sm:px-12 sm:py-24"
        >
          {/* Gradient backdrop */}
          <div
            className="animate-gradient absolute inset-0 bg-gradient-to-br from-indigo-600/25 via-violet-600/15 to-fuchsia-600/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(129,140,248,0.18),transparent)]"
            aria-hidden="true"
          />

          {/* Particles */}
          {!prefersReducedMotion && (
            <div className="absolute inset-0" aria-hidden="true">
              {PARTICLES.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-indigo-200/60"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                  }}
                  animate={{
                    y: [0, -p.drift, 0],
                    opacity: [0, 0.9, 0],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          )}

          <div className="relative">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="heading-lg gradient-text mx-auto max-w-2xl"
            >
              Your next AI feature is one API call away
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="body-lg mx-auto mt-5 max-w-xl"
            >
              Join 12,000+ teams building on NexusAI. Free tier forever, 1M
              tokens a month, production-ready from the first request.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a href="#pricing" className="btn-primary w-full sm:w-auto">
                <span>Start building free</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#" className="btn-secondary w-full sm:w-auto">
                <span>Book a demo</span>
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
            >
              {TRUST_BADGES.map((badge) => (
                <li
                  key={badge.label}
                  className="flex items-center gap-2 text-[13px] text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <badge.icon className="h-4 w-4 text-emerald-400" strokeWidth={1.8} />
                  {badge.label}
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
