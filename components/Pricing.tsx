"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  features: string[];
  cta: string;
  popular?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    tagline: "For weekend builders and quick prototypes.",
    monthly: 0,
    cta: "Start for free",
    features: [
      "1M tokens / month",
      "All open-weight models",
      "2 edge regions",
      "Community support",
      "7-day trace retention",
    ],
  },
  {
    name: "Pro",
    tagline: "For teams shipping AI features to real users.",
    monthly: 49,
    cta: "Start 14-day trial",
    popular: true,
    features: [
      "50M tokens / month included",
      "Every frontier model, one API",
      "All 50+ edge regions",
      "Intelligent routing & failover",
      "Unlimited workflows",
      "90-day trace retention",
      "Priority support (4h SLA)",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For companies where AI is the product.",
    monthly: null,
    cta: "Talk to sales",
    features: [
      "Custom token volume",
      "Dedicated capacity & fine-tunes",
      "BYOK encryption & region pinning",
      "SSO / SAML & audit logs",
      "99.99% uptime SLA",
      "Dedicated solutions engineer",
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" aria-label="Pricing" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="eyebrow gradient-text-accent mb-4">Pricing</p>
          <h2 className="heading-lg gradient-text mb-4">
            Start free. Scale when you do.
          </h2>
          <p className="body-lg">
            Transparent usage-based pricing with no per-seat games. Every plan
            includes streaming, tools, and observability.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-14 flex items-center justify-center gap-3"
        >
          <span
            className={cn(
              "text-sm transition-colors duration-200",
              !yearly ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            onClick={() => setYearly(!yearly)}
            className="relative h-7 w-13 rounded-full border border-white/[0.1] bg-white/[0.05] px-0.5 transition-colors duration-200 hover:border-indigo-400/40"
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={cn(
                "block h-5.5 w-5.5 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500",
                yearly ? "ml-auto" : "ml-0"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm transition-colors duration-200",
              yearly ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Yearly
          </span>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            Save 20%
          </span>
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
          {PLANS.map((plan, i) => {
            const price =
              plan.monthly === null
                ? null
                : yearly
                  ? Math.round(plan.monthly * 0.8)
                  : plan.monthly;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 transition-all duration-300 sm:p-8",
                  plan.popular
                    ? "glow border-indigo-400/30 bg-gradient-to-b from-indigo-500/[0.09] to-violet-500/[0.03] lg:-my-4 lg:py-12"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.03]"
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_4px_24px_rgba(99,102,241,0.45)]">
                    <Sparkles className="h-3 w-3" />
                    Most popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  {price === null ? (
                    <span className="gradient-text text-4xl font-bold tracking-tight">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span className="gradient-text font-mono text-4xl font-bold tabular-nums tracking-tight">
                        ${price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        / month{yearly && price > 0 ? ", billed yearly" : ""}
                      </span>
                    </>
                  )}
                </div>

                <a
                  href="#"
                  className={cn(
                    "mt-7 w-full",
                    plan.popular ? "btn-primary" : "btn-secondary"
                  )}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <ul className="mt-8 space-y-3.5 border-t border-white/[0.06] pt-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full",
                          plan.popular
                            ? "bg-gradient-to-br from-indigo-400/30 to-violet-500/30"
                            : "bg-white/[0.06]"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-2.5 w-2.5",
                            plan.popular ? "text-indigo-200" : "text-emerald-400"
                          )}
                          strokeWidth={3}
                        />
                      </span>
                      <span className="text-sm leading-relaxed text-muted">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center text-sm text-muted-foreground"
        >
          All plans include end-to-end encryption, 99.9%+ uptime, and zero
          data retention on inference.
        </motion.p>
      </div>
    </section>
  );
}
