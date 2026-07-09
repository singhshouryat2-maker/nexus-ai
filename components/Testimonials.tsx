"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  hue: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We replaced three vendor SDKs and an internal routing service with NexusAI in a single sprint. p99 latency dropped 60% and our inference bill dropped 34%. It's the rare platform that's actually simpler than the thing it replaces.",
    name: "Priya Raman",
    role: "VP of Engineering",
    company: "Meridian",
    initials: "PR",
    hue: "from-indigo-400 to-violet-500",
  },
  {
    quote:
      "The routing engine is genuinely magic. We stopped arguing about which model to use — Nexus just picks the right one per request.",
    name: "Daniel Okafor",
    role: "Staff ML Engineer",
    company: "Loomly",
    initials: "DO",
    hue: "from-emerald-400 to-teal-500",
  },
  {
    quote:
      "Went from API key to production traffic in an afternoon. The observability alone is worth the price — we found a $12k/month prompt regression in week one.",
    name: "Sofia Marchetti",
    role: "CTO & Co-founder",
    company: "Harbor",
    initials: "SM",
    hue: "from-fuchsia-400 to-pink-500",
  },
  {
    quote:
      "Failover saved us during the big provider outage in March. Our users never noticed. Our competitors' users definitely did.",
    name: "James Whitfield",
    role: "Head of Platform",
    company: "Cascade",
    initials: "JW",
    hue: "from-amber-400 to-orange-500",
  },
  {
    quote:
      "As a solo founder, I get enterprise-grade AI infra for $49. The free tier got me to my first 100 users; Pro carried me to 50,000. Zero migrations, zero rewrites.",
    name: "Yuki Tanaka",
    role: "Founder",
    company: "Papercut",
    initials: "YT",
    hue: "from-sky-400 to-blue-500",
  },
  {
    quote:
      "Security review took two days instead of two months. SOC 2, region pinning, zero retention — every box our compliance team wanted was already checked.",
    name: "Elena Vasquez",
    role: "Director of Security",
    company: "Northbeam",
    initials: "EV",
    hue: "from-violet-400 to-purple-500",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card mb-5 break-inside-avoid rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_-16px_rgba(99,102,241,0.25)] sm:p-7"
    >
      <Stars />
      <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/85">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3.5">
        {/* Gradient-ring avatar */}
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br p-[2px] ${testimonial.hue}`}
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0a10] text-xs font-semibold text-foreground">
            {testimonial.initials}
          </span>
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-foreground">
            {testimonial.name}
          </div>
          <div className="truncate text-xs text-muted-foreground">
            {testimonial.role} · {testimonial.company}
          </div>
        </div>
      </figcaption>
    </motion.figure>
  );
}

export default function Testimonials() {
  return (
    <section aria-label="Testimonials" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">Loved by builders</p>
          <h2 className="heading-lg gradient-text mb-4">
            Don&apos;t take our word for it
          </h2>
          <p className="body-lg">
            Thousands of teams route their production AI traffic through
            NexusAI. Here&apos;s what a few of them say.
          </p>
        </motion.div>

        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
