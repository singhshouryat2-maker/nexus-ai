"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Send, Check } from "lucide-react";

const COLUMNS = [
  {
    heading: "Product",
    links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  },
  {
    heading: "Developers",
    links: ["Documentation", "API Reference", "SDKs", "Playground", "Examples"],
  },
  {
    heading: "Company",
    links: ["About", "Blog", "Careers", "Customers", "Press kit"],
  },
  {
    heading: "Legal",
    links: ["Privacy", "Terms", "Security", "DPA", "Subprocessors"],
  },
];

/* Brand icons drawn inline — lucide no longer ships brand glyphs */
const SOCIALS = [
  {
    name: "X (Twitter)",
    href: "#",
    path: "M18.9 1.2h3.7l-8.2 9.3L24 22.8h-7.6l-5.9-7.7-6.8 7.7H0l8.7-10L-.5 1.2H7.3l5.4 7.1 6.2-7.1zm-1.3 19.4h2L6.2 3.3H4l13.6 17.3z",
  },
  {
    name: "GitHub",
    href: "#",
    path: "M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.9 18.3 5.2 18.3 5.2c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z",
  },
  {
    name: "LinkedIn",
    href: "#",
    path: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 1 .8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7c0-1-.8-1.7-1.8-1.7z",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer aria-label="Footer" className="relative">
      <div className="divider" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6 lg:gap-8">
          {/* Brand + newsletter */}
          <div className="lg:col-span-2">
            <Link href="#" aria-label="NexusAI home" className="group inline-flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-400 opacity-90 transition-transform duration-300 group-hover:rotate-12" />
                <Sparkles className="relative h-4 w-4 text-white" strokeWidth={2.2} />
              </span>
              <span className="text-[17px] font-semibold tracking-tight text-foreground">
                Nexus<span className="gradient-text-accent">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              One API for every frontier model. Built for teams who ship.
            </p>

            <form onSubmit={onSubscribe} className="mt-6">
              <label
                htmlFor="newsletter-email"
                className="mb-2 block text-xs font-medium text-muted"
              >
                Get product updates — no spam, ever
              </label>
              <div className="relative max-w-xs">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2.5 pl-3.5 pr-12 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-200 focus:border-indigo-400/50 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  aria-label={subscribed ? "Subscribed" : "Subscribe"}
                  className="absolute right-1.5 top-1/2 flex h-7 w-8 -translate-y-1/2 items-center justify-center rounded-md bg-gradient-to-r from-indigo-500 to-violet-500 text-white transition-all duration-200 hover:shadow-[0_2px_12px_rgba(99,102,241,0.5)] disabled:opacity-80"
                >
                  {subscribed ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-xs text-emerald-400"
                  role="status"
                >
                  You&apos;re in — welcome aboard.
                </motion.p>
              )}
            </form>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="divider mt-14" />
        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <p className="text-[13px] text-muted-foreground">
            © {new Date().getFullYear()} NexusAI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] text-muted-foreground transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.05] hover:text-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
